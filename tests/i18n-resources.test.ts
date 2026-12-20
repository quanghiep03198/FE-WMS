import i18next from 'i18next'
import { describe, expect, it } from 'vitest'
import { LOCALES } from '../src/common/constants/constants'
import { Languages } from '../src/common/constants/enums'
import { DefectDescriptionTemplate } from '../src/features/defective-goods/constants/templates'
import { resources } from '../src/i18n/i18n-resources'

const flattenStrings = (value: unknown, parentKey = ''): Map<string, string> => {
	const result = new Map<string, string>()

	if (typeof value === 'string') {
		result.set(parentKey, value)
	} else if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
		for (const [key, nestedValue] of Object.entries(value)) {
			const path = parentKey ? `${parentKey}.${key}` : key
			for (const [nestedKey, nestedString] of flattenStrings(nestedValue, path)) {
				result.set(nestedKey, nestedString)
			}
		}
	}

	return result
}

const placeholders = (value: string) => [...value.matchAll(/{{(.*?)}}/g)].map((match) => match[1]).sort()

describe('i18n resources', () => {
	it('provides login messages in every supported language', async () => {
		const i18n = i18next.createInstance()
		await i18n.init({ resources, fallbackLng: false })

		for (const language of ['en', 'vi', 'cn', 'km']) {
			for (const key of ['end_to_end_workflows', 'full_digitization', 'supply_chain_description']) {
				expect(i18n.exists(`ns_auth:texts.${key}`, { lng: language }), `${language}: ${key}`).toBe(true)
			}
		}

		expect(i18n.t('ns_auth:texts.full_digitization', { lng: 'en' })).toBe('Full Digitization')
		expect(i18n.t('ns_auth:texts.end_to_end_workflows', { lng: 'en' })).toBe('End-to-End Workflows')
	})

	it('registers Khmer while preserving the existing locales', () => {
		expect(Reflect.get(Languages, 'KHMER')).toBe('km')
		expect(LOCALES).toContainEqual({ value: 'km', label: 'Khmer' })
		expect(Object.keys(resources)).toEqual(expect.arrayContaining(['vi', 'en', 'cn', 'km']))
	})

	it('matches English namespaces, keys, and interpolation placeholders', () => {
		const khmer = Reflect.get(resources, 'km') as Record<string, unknown>

		expect(khmer).toBeDefined()
		expect(Object.keys(khmer).sort()).toEqual(Object.keys(resources.en).sort())

		for (const [namespace, englishResource] of Object.entries(resources.en)) {
			const englishStrings = flattenStrings(englishResource)
			const khmerStrings = flattenStrings(khmer[namespace])
			const missingKeys = [...englishStrings.keys()].filter((key) => !khmerStrings.has(key))
			const extraKeys = [...khmerStrings.keys()].filter((key) => !englishStrings.has(key))

			expect.soft({ missingKeys, extraKeys }, namespace).toEqual({ missingKeys: [], extraKeys: [] })

			for (const [key, englishValue] of englishStrings) {
				expect(placeholders(khmerStrings.get(key) ?? ''), `${namespace}.${key}`).toEqual(placeholders(englishValue))
			}
		}
	})

	it('provides a Khmer defect description template', () => {
		expect(Reflect.get(DefectDescriptionTemplate, 'km')).toContain('ប្រភេទកំហុសដែលបានរកឃើញ')
	})

	it('provides warehouse and storage location labels in every locale', async () => {
		const i18n = i18next.createInstance()
		await i18n.init({ resources, fallbackLng: false })

		for (const language of ['en', 'vi', 'cn', 'km']) {
			for (const key of ['ns_inoutbound:labels.archived_warehouse', 'ns_inoutbound:labels.storage_location'] as const) {
				expect(i18n.exists(key, { lng: language }), `${language}: ${key}`).toBe(true)
				expect(i18n.t(key, { lng: language }).trim(), `${language}: ${key}`).not.toBe('')
			}
		}
	})
})
