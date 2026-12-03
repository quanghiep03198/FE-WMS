import { useInterval } from 'ahooks'
import axios, { AxiosError } from 'axios'
import { Wifi, WifiOff } from 'lucide-react'
import { useRef } from 'react'
import { toast } from 'sonner'

import { AppConfigs } from '@configs/app.config'

/**
 * @event
 * Event that detects network connection is changed (online/offline)
 */
export const NETWORK_CONNECTION_CHANGE = 'NETWORK_CONNECTION_CHANGE' as const

export default function NetworkDetector() {
	const toastRef = useRef<string | number | undefined>(undefined)
	const statusRef = useRef<'success' | 'error'>(null)

	useInterval(
		() => {
			axios
				.request({ baseURL: AppConfigs.BASE_API_URL.replace('api', ''), url: '/metrics', method: 'GET' })
				.then(() => {
					window.dispatchEvent(new CustomEvent(NETWORK_CONNECTION_CHANGE, { detail: true }))
					if (statusRef.current !== 'success') {
						toastRef.current = toast.success('You are back to online.', {
							id: toastRef.current,
							icon: <Wifi size={16} stroke='var(--foreground)' />,
							description: null,
							duration: 2000
						})
						statusRef.current = 'success'
					}
				})
				.catch((e: AxiosError) => {
					if (e.code === AxiosError.ERR_NETWORK) {
						window.dispatchEvent(new CustomEvent(NETWORK_CONNECTION_CHANGE, { detail: false }))
						if (statusRef.current !== 'error') {
							toastRef.current = toast.error('Network error', {
								id: toastRef.current,
								icon: <WifiOff stroke='var(--foreground)' />,
								description: 'You are currently offline.',
								duration: 2000
							})
							statusRef.current = 'error'
						}
					}
				})
		},
		import.meta.env.PROD ? 5000 : 1000,
		{ immediate: true }
	)

	return null
}
