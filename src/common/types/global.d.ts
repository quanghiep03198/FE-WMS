import type { HttpStatusCode } from 'axios'

export declare global {
	interface InternalImportMetaEnv {
		// * Application
		readonly VITE_NODE_ENV: RuntimeEnvironment
		readonly VITE_APP_PORT: string
		readonly VITE_APP_DOMAIN: string
		readonly VITE_APP_IP: string
		readonly VITE_APP_VERSION: string
		readonly VITE_APP_TENANT: 'VA1' | 'VB1' | 'VB2' | 'CA1'

		readonly VITE_LIANYING_APP_DOMAIN: string
		readonly VITE_LIANSHUN_APP_DOMAIN: string
		readonly VITE_KHRU_APP_DOMAIN: string
		readonly VITE_LIANYING_APP_IP: string
		readonly VITE_LIANSHUN_APP_IP: string
		readonly VITE_KHRU_APP_IP: string
		// * Backend
		readonly VITE_MES_URL: string
		readonly VITE_GRAFANA_URL: string
		readonly VITE_API_BASE_URL: string
		readonly VITE_API_BASE_CLF_URL: string
		readonly VITE_WEBSOCKET_URL: string
		readonly VITE_WEBSOCKET_CLF_URL: string
		readonly VITE_DEFAULT_TTL: number
		readonly VITE_REQUEST_TIMEOUT: number
		// * Bcrypt
		readonly VITE_BCRYPT_SALT_ROUND: number
		// * Sentry
		readonly VITE_SENTRY_PROJECT: string
		readonly VITE_SENTRY_ORG: string
		readonly VITE_SENTRY_DSN: string
		readonly SENTRY_AUTH_TOKEN: string
	}

	interface Navigator {
		connection: {
			downlink: number
			downlinkMax: number
			effectiveType: '4g' | '3g' | '2g' | 'slow-2g'
			rtt: number
			saveData: boolean
		}
	}

	type RuntimeEnvironment = 'production' | 'development' | 'test'

	type ResponseBody<T> = {
		message: string
		statusCode: HttpStatusCode
		metadata: T
		path: string
		stack?: string
		timestamp: Date
	}

	type WsResponseBody<T> = {
		event: string
		ok: boolean
		error: null | string | object
		metadata: T
	}

	type Pagination<T = unknown> = {
		data: Array<T>
		hasNextPage: boolean
		hasPrevPage: boolean
		limit: number
		page: number
		totalDocs: number
		totalPages: number
		nextPage: number | null
		prevPage: number | null
	}

	export type FactoryCode = 'VA1' | 'VB1' | 'VB2' | 'CA1'

	type Locale = 'vi' | 'en' | 'cn' | 'km'

	type Bit = 0 | 1

	type AnonymousFunction = (...args: any[]) => any

	type RowDeletionType = 'single' | 'multiple' | undefined

	type FirstParameter<T> = T extends (first: infer FirstArgument, ...args: any[]) => any ? FirstArgument : never

	type Parameter<T> = T extends (param: infer Argument) => any ? Argument : never

	type ArrayElement<T> = T extends (infer U)[] ? U : never

	type AnyObject = Record<string | symbol, any>

	type ExtractObjectValue<T extends AnyObject, K extends keyof T> = T[K]

	type Nullish<T> = T | null | undefined

	type Literal<T> = T extends string | number | boolean ? T : never

	interface Set<T> {
		at(index: number): T | undefined
	}
}
