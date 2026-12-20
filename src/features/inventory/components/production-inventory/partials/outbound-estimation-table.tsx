import type { Row } from '@tanstack/react-table'
import { createColumnHelper } from '@tanstack/react-table'
import { format } from 'date-fns'
import { CalendarOff, ChevronDown, ChevronRight, ListCollapse } from 'lucide-react'
import { memo, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import formatIntlNumber from '@common/utils/format-intl-number'
import { ROW_EXPANSION_COLUMN_ID } from '@components/addons/tanstack-table/constants'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { TableCell, TableFooter, TableRow } from '@components/ui/table'
import { StockFlow } from '@features/finished-goods/constants/enums'
import type { IOutboundEstimation } from '@features/inventory/types'
import DataTable from '../data-table'

type OutboundEstimationTableProps = {
	data: IOutboundEstimation[]
}

export const OutboundEstimationTable: React.FC<OutboundEstimationTableProps> = ({ data }) => {
	const { t, i18n } = useTranslation()
	const columnHelper = createColumnHelper<IOutboundEstimation>()

	const columns = useMemo(() => {
		return [
			columnHelper.display({
				id: ROW_EXPANSION_COLUMN_ID,
				size: 50,
				enableSorting: false,
				enableColumnFilter: false,
				header: ({ table }) => (
					<Tooltip message={t('ns_common:actions.fold')} triggerProps={{ asChild: true }}>
						<button
							className='text-muted-foreground hover:text-foreground absolute inset-0 flex h-full w-full items-center justify-center transition-colors duration-200'
							onClick={() => table.toggleAllRowsExpanded(false)}>
							<ListCollapse size={18} />
						</button>
					</Tooltip>
				),
				cell: ({ row, table }) => (
					<button
						className='absolute inset-0 flex h-full w-full items-center justify-center'
						onClick={() => {
							table.toggleAllRowsExpanded(false)
							row.toggleExpanded(!row.getIsExpanded())
						}}>
						{row.getIsExpanded() ? <ChevronDown /> : <ChevronRight />}
					</button>
				)
			}),
			columnHelper.accessor('po', {
				header: t('ns_erp:fields.po'),
				cell: (info) => info.getValue(),
				size: 160,
				enableSorting: true,
				enableColumnFilter: true,
				meta: { title: t('ns_erp:fields.po') }
			}),
			columnHelper.accessor('xf_date', {
				header: t('ns_erp:fields.outbound_date'),
				cell: (info) => {
					const value = info.getValue()
					return value ? (
						format(new Date(value), 'yyyy-MM-dd')
					) : (
						<Div className='place-items-center'>
							<CalendarOff className='stroke-muted-foreground' />
						</Div>
					)
				},
				size: 160,
				enableSorting: true,
				enableGlobalFilter: false,
				meta: { title: t('ns_erp:fields.outbound_date'), align: 'center' }
			}),
			columnHelper.accessor('last_outbound_date', {
				header: t('ns_erp:fields.last_outbound_time'),
				cell: (info) => {
					const value = info.getValue()
					return value ? (
						format(new Date(value), 'yyyy-MM-dd')
					) : (
						<Div className='place-items-center'>
							<CalendarOff className='stroke-muted-foreground' />
						</Div>
					)
				},
				size: 160,
				enableSorting: true,
				enableGlobalFilter: false,
				meta: { title: t('ns_erp:fields.last_outbound_time'), align: 'center' }
			}),
			columnHelper.accessor('order_qty', {
				header: t('ns_erp:fields.order_qty'),
				cell: (info) => formatIntlNumber(info.getValue()),
				size: 160,
				enableSorting: true,
				enableGlobalFilter: false,
				meta: { title: t('ns_erp:fields.order_qty'), align: 'right', filterVariant: 'range' }
			}),
			columnHelper.accessor('shipped_out_qty', {
				header: t('ns_erp:fields.outbound_qty'),
				size: 160,
				enableSorting: true,
				enableGlobalFilter: false,
				cell: (info) => formatIntlNumber(info.getValue()),
				meta: { title: t('ns_erp:fields.outbound_qty'), align: 'right' }
			})
		]
	}, [i18n.language])

	return (
		<DataTable
			caption={t('ns_inoutbound:description.outbound_estimation')}
			columns={columns}
			data={data ?? []}
			dataType={StockFlow.OUTBOUND}
			footer={DataTableFooter}
		/>
	)
}

const DataTableFooter: React.FC<{ rows: Row<IOutboundEstimation>[] }> = memo(({ rows }) => {
	const { t } = useTranslation()

	return (
		<TableFooter className='sticky bottom-0 z-20'>
			<TableRow className='bg-table-head [&_td:not(first-child)]:bg-table-head [&_td]:h-10 [&_td]:border-x-0 [&_td]:border-t'>
				<TableCell align='left' className='sticky left-0 z-10 bg-transparent! font-semibold' colSpan={3}>
					{t('ns_common:common_fields.total')}
				</TableCell>
				<TableCell align='right' className='font-semibold'>
					{formatIntlNumber(rows?.reduce((acc, curr) => acc + curr.original.order_qty, 0) ?? 0)}
				</TableCell>
				<TableCell align='right' className='font-semibold' colSpan={2}>
					{formatIntlNumber(rows?.reduce((acc, curr) => acc + curr.original.shipped_out_qty, 0) ?? 0)}
				</TableCell>
			</TableRow>
		</TableFooter>
	)
})

DataTableFooter.displayName = 'DataTableFooter'
