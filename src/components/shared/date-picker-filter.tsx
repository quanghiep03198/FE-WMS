import { DatePicker } from '@components/ui/date-picker'
import { format } from 'date-fns'

import { useReportPageQueryParams } from '../../features/report/hooks/use-report-page-query-params'

const DatePickerFilter: React.FC = () => {
	const { searchParams, setParams } = useReportPageQueryParams()

	return (
		<DatePicker
			disabled={{ after: new Date() }}
			mode='single'
			selected={searchParams['date:eq'] ? new Date(searchParams['date:eq']) : new Date()}
			onSelect={(value) => {
				if (value) setParams({ ...searchParams, 'date:eq': format(value, 'yyyy-MM-dd') })
			}}
		/>
	)
}

export default DatePickerFilter
