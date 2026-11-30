import { Languages } from '@common/constants/enums'
import i18next from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import { AppConfigs } from '@configs/app.config'
import { resources } from './i18n-resources'

i18next
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		resources: resources,
		defaultNS: ['ns_common'],
		fallbackLng: Languages.ENGLISH,
		debug: false,
		cleanCode: true,
		saveMissing: true,
		supportedLngs: Object.values(Languages),
		lowerCaseLng: true,
		preload: Object.values(Languages),
		lng: localStorage.getItem(AppConfigs.I18N_STORAGE_KEY) ?? Languages.ENGLISH,
		interpolation: {
			escapeValue: false
		},
		react: {
			useSuspense: true
		}
	})

// eslint-disable-next-line no-barrel-files/no-barrel-files
export { i18next as i18n }

/**
 * @deprecated
 * Use local resources instead
	backend: {
		backends: [HttpBackend, resourcesToBackend((lng, ns) => import(`./locales/${lng}/${ns}.json`))],
		backendOptions: [
			{
				loadPath: '/locales/{{lng}}/{{ns}}.json'
			}
		]
	}
 */
