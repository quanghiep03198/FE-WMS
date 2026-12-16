import { BotMessageSquare, CheckIcon, Forklift, Truck } from 'lucide-react';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import tw from 'tailwind-styled-components';

import { Div } from '@components/customs/div';
import { Typography } from '@components/customs/typography';
import SplitText from '@components/motions/split-text';
import { FormControl, FormField, FormItem, FormLabel } from '@components/ui/form';
import { RadioGroup, RadioGroupItem } from '@components/ui/radio-group';
import { StockFlow } from '@features/finished-goods/constants/enums';

const WarehouseDataTypeFieldControl: React.FC = () => {
	const { t } = useTranslation()
	const { setValue } = useFormContext()

	return (
		<Div className='place-content-center place-items-center space-y-4 mt-6'>
			<Div className='flex items-center justify-center'>
				<BotMessageSquare className='animate-in zoom-in-0 slide-in-from-bottom-2 mr-2 duration-500' size={24} />

				<SplitText
					className='italic'
					delay={50}
					duration={0.1}
					effect='fade'
					hoverEffect='none'
					loop={false}
					mask={false}
					rootMargin='-100px'
					splitType='chars'
					staggerFrom='start'
					tag='span'
					text={t('ns_common:others.lookup_question')}
					textAlign='left'
					threshold={0.1}
					trigger='load'
				/>
			</Div>
			<FormField
				name='type'
				render={({ field }) => (
					<FormItem>
						<RadioGroup
							className='mx-auto grid max-w-3xl grid-cols-2 items-stretch gap-x-4 '
							defaultValue={StockFlow.INBOUND}
							value={field.value}
							onValueChange={(value) => {
								field.onChange(value)
								setValue('order', '')
							}}>
							<FormItem>
								<StyledFormLabel aria-checked={field.value === StockFlow.INBOUND} htmlFor={StockFlow.INBOUND}>
									<FormControl>
										<RadioGroupItem className='hidden' id={StockFlow.INBOUND} value={StockFlow.INBOUND} />
									</FormControl>
									<Forklift className='mr-2' size={32} strokeWidth={1} />
									<Div className='space-y-1.5'>
										<Typography> {t('ns_inoutbound:action_types.stock_in')}</Typography>
										<Typography
											className='text-muted-foreground block w-full max-w-3/4 font-normal'
											variant='small'>
											{t('ns_inoutbound:description.inbound_history_lookup')}
										</Typography>
									</Div>
									<CheckIcon
										aria-checked={field.value === StockFlow.INBOUND}
										className='absolute top-4 right-4 ml-auto scale-75 opacity-0 transition-[scale,opacity] duration-200 aria-checked:opacity-100'
										size={28}
									/>
								</StyledFormLabel>
							</FormItem>
							<FormItem>
								<StyledFormLabel aria-checked={field.value == StockFlow.OUTBOUND} htmlFor={StockFlow.OUTBOUND}>
									<FormControl>
										<RadioGroupItem className='sr-only' id={StockFlow.OUTBOUND} value={StockFlow.OUTBOUND} />
									</FormControl>
									<Truck className='mr-2 scale-x-[-1]' size={32} strokeWidth={1} />
									<Div className='space-y-1.5'>
										<Typography>{t('ns_inoutbound:action_types.stock_out')}</Typography>
										<Typography
											className='text-muted-foreground block w-full max-w-3/4 font-normal'
											variant='small'>
											{t('ns_inoutbound:description.outbound_history_lookup')}
										</Typography>
									</Div>
									<CheckIcon
										aria-checked={field.value === StockFlow.OUTBOUND}
										className='absolute top-4 right-4 ml-auto scale-75 opacity-0 transition-[scale,opacity] duration-200 aria-checked:opacity-100'
										size={28}
									/>
								</StyledFormLabel>
							</FormItem>
						</RadioGroup>
					</FormItem>
				)}
			/>
		</Div>
	)
}

const StyledFormLabel = tw(FormLabel)<React.ComponentProps<typeof FormLabel>>`
	h-full relative *:text-pretty cursor-pointer select-none grid items-start grid-cols-[3rem_auto] [&>svg]:place-self-start rounded-lg border px-6 py-4 font-medium transition-colors duration-200 aria-checked:bg-background aria-checked:border-primary from-15% to-background aria-checked:text-foreground
`

export default WarehouseDataTypeFieldControl
