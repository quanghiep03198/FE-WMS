import { CalendarIcon } from '@radix-ui/react-icons'
import { format } from 'date-fns'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { useDateLocale } from '@hooks/use-date-locale'
import { Button } from './button'
import type { CalendarProps } from './calendar'
import { Calendar } from './calendar'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

type DatePickerProps = Omit<Extract<CalendarProps, { mode: 'single' }>, 'mode'> & {
	mode?: 'single'
}

export const DatePicker: React.FC<DatePickerProps> = ({ selected, ...props }) => {
	const locale = useDateLocale()
	const { t } = useTranslation()

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					variant='outline'
					className={cn(
						'bg-background min-w-60 justify-start text-left font-normal',
						!selected && 'text-muted-foreground'
					)}>
					<CalendarIcon className='mr-2 size-4' />
					<span className='first-letter:uppercase'>
						{selected ? format(selected, 'PPP', { locale }) : t('ns_common:actions.pick_a_date')}
					</span>
				</Button>
			</PopoverTrigger>
			<PopoverContent className='w-auto p-0'>
				<Calendar {...props} initialFocus={true} mode='single' selected={selected} />
			</PopoverContent>
		</Popover>
	)
}
