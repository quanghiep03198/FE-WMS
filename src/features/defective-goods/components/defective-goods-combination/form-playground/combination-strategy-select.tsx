import { Keyboard, Router, Usb } from 'lucide-react'
import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'

import { Div } from '@components/customs/div'
import { Label } from '@components/ui/label'
import { RadioGroup, RadioGroupItem } from '@components/ui/radio-group'
import { CombinationStrategy } from '@features/defective-goods/constants/enums'
import { useSwitchCombinationStrategy } from '../../../hooks/use-switch-combination-strategy'

const CombinationStrategySelect: React.FC<{ disabled: boolean }> = ({ disabled }) => {
	const { currentStrategy, setStrategy } = useSwitchCombinationStrategy()
	const { t } = useTranslation()

	return (
		<RadioGroup
			className='items-center gap-x-6 flex [&>div[role=radiogroup]]:inline-flex [&>div[role=radiogroup]]:items-center [&>div[role=radiogroup]]:gap-x-2'
			disabled={disabled}
			value={currentStrategy}
			onValueChange={(value: CombinationStrategy) => setStrategy(value)}>
			<Div role='radiogroup'>
				<RadioGroupItem disabled={disabled} id='uhf-device-strategy' value={CombinationStrategy.UHF} />
				<RadioGroupLabel aria-disabled={disabled} htmlFor='uhf-device-strategy'>
					UHF <Router size={18} />
				</RadioGroupLabel>
			</Div>
			<Div role='radiogroup'>
				<RadioGroupItem id='usb-strategy' value={CombinationStrategy.USB} />
				<RadioGroupLabel aria-disabled={disabled} htmlFor='usb-strategy'>
					USB <Usb size={18} />
				</RadioGroupLabel>
			</Div>
			<Div role='radiogroup'>
				<RadioGroupItem id='manually-strategy' value={CombinationStrategy.MANUALLY} />
				<RadioGroupLabel aria-disabled={disabled} htmlFor='manually-strategy'>
					{t('ns_common:titles.manually')} <Keyboard size={18} />
				</RadioGroupLabel>
			</Div>
		</RadioGroup>
	)
}

const RadioGroupLabel = tw(Label)<
	React.ComponentProps<typeof Label>
>`inline-flex items-center gap-x-2 aria-disabled:text-muted-foreground`

export default memo(CombinationStrategySelect)
