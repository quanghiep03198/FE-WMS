import { useLocalStorageState, useUpdateEffect } from 'ahooks'
import { Ligature } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Div } from '@components/customs/div'
import { Label } from '@components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select'

const fontOptions = [
	{ label: 'System', value: '*:font-sans!' },
	{ label: 'Roboto', value: '*:font-roboto!' }
]

const FontSelect = () => {
	const { t } = useTranslation()

	const [font, setFont] = useLocalStorageState<string>('font', {
		defaultValue: '*:font-sans!',
		listenStorageChange: true
	})

	useUpdateEffect(() => {
		document.body.classList.add(font)
	}, [font])

	return (
		<Div className='space-y-2'>
			<Label htmlFor='font'>{t('ns_common:settings.font')}</Label>
			<Select
				value={font ?? ''}
				onValueChange={(value) => {
					setFont((prev) => {
						if (prev) document.body.classList.remove(prev)
						return value
					})
				}}>
				<SelectTrigger className='gap-x-2' id='font'>
					<Ligature />
					<SelectValue placeholder='Select font' />
				</SelectTrigger>
				<SelectContent>
					{fontOptions.map((option) => (
						<SelectItem key={option.value} value={option.value}>
							{option.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</Div>
	)
}

export default FontSelect
