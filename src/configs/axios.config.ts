import type { AxiosError, AxiosInstance } from 'axios'
import axios, { HttpStatusCode } from 'axios'
import qs from 'qs'

import type { FactoryCode } from '@common/constants/enums'
import { Languages, RequestHeaders } from '@common/constants/enums'
import env from '@common/utils/env'
import { Json } from '@common/utils/json'
import { AuthService } from '@features/auth/services/auth.service'
import { AppConfigs } from './app.config'

type PromiseExecutor<T = unknown> = {
	resolve: (value: T) => void
	reject: (reason?: unknown) => void
}

export class AxiosClient {
	public instance: AxiosInstance
	private isRefreshingToken = false
	private unauthorizedRequestHandlers: Array<PromiseExecutor<string | null>> = []

	constructor(baseURL: string, version: string = '1.0') {
		// * Instance configuration
		this.instance = axios.create({
			baseURL: baseURL,
			timeout: 60_000,
			withCredentials: true,
			headers: {
				[RequestHeaders.CONTENT_TYPE]: 'application/json',
				[RequestHeaders.API_VERSION]: version
			},
			paramsSerializer: (params) => {
				return qs.stringify(params, {
					skipNulls: true,
					format: 'RFC1738' // use RFC1738 to encode spaces as '+'
				})
			}
		})
		// * Instance request interceptor
		this.instance.interceptors.request.use(
			(config) => {
				const storedLocale = localStorage.getItem(AppConfigs.I18N_STORAGE_KEY)
				const locale = storedLocale ? Json.parse<Languages>(storedLocale) : Languages.ENGLISH
				const user = AuthService.getCredentials()
				config.headers[RequestHeaders.USER_REQUEST] = user?.username
				config.headers[RequestHeaders.FACTORY_CODE] = env<FactoryCode>('VITE_APP_TENANT')
				config.headers[RequestHeaders.ACCEPT_LANGUAGE] = locale
				return config
			},
			(error) => Promise.reject(error)
		)
		// * Instance response interceptor
		this.instance.interceptors.response.use(
			(response) => response.data,
			async (error: AxiosError<ResponseBody<unknown>>) => {
				const originalRequest = error.config
				const errorStatus = error.response?.status

				if (originalRequest && !originalRequest.retry && errorStatus === HttpStatusCode.Unauthorized) {
					const abortController = new AbortController()

					if (this.isRefreshingToken) {
						return new Promise((resolve, reject) => {
							this.unauthorizedRequestHandlers.push({ resolve, reject })
						})
							.then((token) => {
								originalRequest.headers['Authorization'] = `Bearer ${token}`
								return this.instance(originalRequest)
							})
							.catch((err) => {
								return Promise.reject(err)
							})
					}
					// * Marking the request is refreshing token
					this.isRefreshingToken = true

					try {
						const { metadata } = await AuthService.refreshToken(abortController.signal)
						if (metadata && 'newAccessToken' in metadata) this.processQueue(null, metadata.newAccessToken)
						const response = await this.instance(originalRequest)
						originalRequest.retry = true
						return response
					} catch (error) {
						this.processQueue(error, null)
						throw error
					} finally {
						this.isRefreshingToken = false
					}
				}

				throw error
			}
		)
	}

	private processQueue(error, token) {
		this.unauthorizedRequestHandlers.forEach((promise) => {
			if (error) {
				promise.reject(error)
			} else {
				promise.resolve(token)
			}
		})
		this.unauthorizedRequestHandlers = []
	}
}

const { instance } = new AxiosClient(AppConfigs.BASE_API_URL, '1.0')

export { instance as default }
