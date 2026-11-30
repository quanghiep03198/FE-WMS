import env from '@common/utils/env'
import { isIPv4 } from '@common/utils/ip'

export class AppConfigs {
	public static readonly I18N_STORAGE_KEY = 'i18nextLng'

	public static readonly TOAST_DURATION = 2000

	public static readonly BASE_API_URL =
		window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
			? env('VITE_API_BASE_URL')
					.replace('localhost', window.location.hostname)
					.replace('127.0.0.1', window.location.hostname)
			: isIPv4(window.location.hostname)
				? env('VITE_API_BASE_URL')
				: env('VITE_API_BASE_CLF_URL')

	public static readonly BASE_WEBSOCKET_URL =
		window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
			? env('VITE_WEBSOCKET_URL')
					.replace('localhost', window.location.hostname)
					.replace('127.0.0.1', window.location.hostname)
			: isIPv4(window.location.hostname)
				? env('VITE_WEBSOCKET_URL')
				: env('VITE_WEBSOCKET_CLF_URL')
}
