import { useTranslation } from 'react-i18next'

import formatIntlNumber from '@common/utils/format-intl-number'
import { Skeleton } from '@components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@components/ui/table'

export default function DataTableSummary({
	isLoading,
	accumulatedQuantity,
	missingQuantity
}: {
	isLoading: boolean
	accumulatedQuantity: number
	missingQuantity: number
}) {
	const { t } = useTranslation()

	return (
		<Table className='w-full table-fixed'>
			<TableHeader className='[&_th]:bg-table-head [&_th]:text-table-head-foreground'>
				<TableRow>
					<TableHead className='text-foreground!' colSpan={2}>
						{t('ns_common:titles.overall')}
					</TableHead>
				</TableRow>
				<TableRow>
					<TableHead align='right'>{t('ns_erp:fields.accumulated_qty')}</TableHead>
					<TableHead align='right'>{t('ns_erp:fields.missing_qty')}</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				<TableRow className='divide-x *:font-medium'>
					<TableCell align='right'>
						{isLoading ? <Skeleton variant='shimmer' /> : formatIntlNumber(accumulatedQuantity)}
					</TableCell>
					<TableCell align='right'>
						{isLoading ? <Skeleton variant='shimmer' /> : formatIntlNumber(missingQuantity)}
					</TableCell>
				</TableRow>
			</TableBody>
		</Table>
	)
}
