import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import i18next from 'i18next'
import React from 'react'
import { I18nextProvider, initReactI18next, useTranslation } from 'react-i18next'
import { afterEach, expect, it, vi } from 'vitest'

import { MultiSelect } from '@components/customs/multi-select'

afterEach(() => {
	vi.restoreAllMocks()
})

it.each([false, true])('shows and selects translated options with canSelectAll=%s', async (canSelectAll) => {
	const i18n = i18next.createInstance()
	await i18n.use(initReactI18next).init({
		lng: 'en',
		fallbackLng: 'en',
		resources: {
			en: { translation: { option: 'Option A' } },
			vi: { translation: { option: 'Lua chon A' } }
		}
	})

	vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(function (this: HTMLElement) {
		if (!this.hasAttribute('cmdk-list')) return 0
		const itemHeight = this.querySelectorAll('[cmdk-item]').length * 32
		const minHeight = parseFloat(window.getComputedStyle(this).minHeight) || 0
		return Math.max(itemHeight, minHeight)
	})

	const style = document.createElement('style')
	style.textContent = '.min-h-8 { min-height: 32px; }'
	document.head.append(style)
	const scrollIntoView = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
	Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: () => {} })

	const onValueChange = vi.fn()
	function LocalizedMultiSelect() {
		const { t } = useTranslation()
		return (
			<MultiSelect
				canSelectAll={canSelectAll}
				datalist={[{ label: t('option'), value: 'a' }]}
				labelField='label'
				modalPopover={false}
				valueField='value'
				onValueChange={onValueChange}
			/>
		)
	}

	try {
		render(
			<I18nextProvider i18n={i18n}>
				<LocalizedMultiSelect />
			</I18nextProvider>
		)

		fireEvent.click(screen.getByRole('button', { name: 'Select options' }))
		await waitFor(() => expect(screen.getByText('Option A')).toBeVisible())
		await act(() => i18n.changeLanguage('vi'))

		await waitFor(() => expect(screen.getByText('Lua chon A')).toBeVisible())
		fireEvent.click(screen.getByText('Lua chon A'))
		expect(onValueChange).toHaveBeenCalledWith(['a'])
	} finally {
		style.remove()
		if (scrollIntoView) Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollIntoView)
		else Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
	}
})
