import { createColumnHelper } from '@tanstack/react-table'
import type { ColumnDef, Row } from '@tanstack/react-table'
import { format } from 'date-fns'
import { CalendarOff, ChevronDown, ChevronRight, ListCollapse } from 'lucide-react'
import React, { memo, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import formatIntlNumber from '@common/utils/format-intl-number'
import { ROW_EXPANSION_COLUMN_ID } from '@components/addons/tanstack-table/constants'
import { fuzzyFilter } from '@components/addons/tanstack-table/utils/fuzzy-filter.util'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { TableCell, TableFooter, TableRow } from '@components/ui/table'
import { StockFlow } from '@features/finished-goods/constants/enums'
import type { IInboundInventory } from '@features/inventory/types'
import DataTable from '../data-table'

type InboundOrderTableProps = {
	data: Array<IInboundInventory>
}

const InboundOrderTable: React.FC<InboundOrderTableProps> = ({ data }) => {
	const { t, i18n } = useTranslation()

	const columnHelper = createColumnHelper<IInboundInventory>()

	const columns = useMemo<ColumnDef<IInboundInventory, any>[]>(() => {
		return [
			columnHelper.display({
				id: ROW_EXPANSION_COLUMN_ID,
				size: 50,
				enableSorting: false,
				enableColumnFilter: false,
				meta: { align: 'center' },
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
			columnHelper.accessor('mo_no', {
				header: t('ns_erp:fields.mo_no'),
				cell: (info) => info.getValue(),
				size: 120,
				maxSize: 120,
				enableSorting: true,
				enableColumnFilter: true,
				filterFn: fuzzyFilter,
				meta: { title: t('ns_erp:fields.mo_no') }
			}),
			columnHelper.accessor('last_inbound_date', {
				header: t('ns_erp:fields.last_inbound_time'),
				cell: (info) => {
					const value = info.getValue()
					return value ? (
						format(value, 'yyyy-MM-dd')
					) : (
						<Div className='place-items-center'>
							<CalendarOff className='stroke-muted-foreground' />
						</Div>
					)
				},
				size: 180,
				enableSorting: true,
				enableGlobalFilter: false,
				meta: { title: t('ns_erp:fields.last_inbound_time'), align: 'center' }
			}),
			columnHelper.accessor('order_qty', {
				header: t('ns_erp:fields.order_qty'),
				enableSorting: true,
				enableGlobalFilter: false,
				cell: (info) => formatIntlNumber(info.getValue()),
				meta: {
					title: t('ns_erp:fields.order_qty'),
					align: 'right'
				}
			}),
			columnHelper.accessor('instock_qty', {
				header: t('ns_erp:fields.inbound_qty'),
				cell: (info) => formatIntlNumber(info.getValue()),
				enableSorting: true,
				enableGlobalFilter: false,
				meta: {
					title: t('ns_erp:fields.inbound_qty'),
					align: 'right',
					filterVariant: 'range'
				}
			})
		]
	}, [i18n.language])

	return (
		<DataTable
			caption={t('ns_inoutbound:description.inbound_directive')}
			columns={columns}
			data={data ?? []}
			dataType={StockFlow.INBOUND}
			footer={({ rows }) => <DataTableFooter rows={rows} />}
		/>
	)
}

const DataTableFooter = memo(({ rows }: { rows: Row<IInboundInventory>[] }) => {
	const { t } = useTranslation()
	return (
		<TableFooter className='sticky bottom-0 z-20'>
			<TableRow className='bg-table-head [&_td:not(first-child)]:bg-table-head [&_td]:h-10 [&_td]:border-x-0 [&_td]:border-t'>
				<TableCell align='left' className='sticky left-0 z-10 bg-transparent! font-semibold' colSpan={3}>
					{t('ns_common:common_fields.total')}
				</TableCell>
				<TableCell align='right' className='font-semibold'>
					{formatIntlNumber(rows?.reduce((total, item) => total + item.original.order_qty, 0) ?? 0)}
				</TableCell>
				<TableCell align='right' className='font-semibold'>
					{formatIntlNumber(rows?.reduce((total, item) => total + item.original.instock_qty, 0) ?? 0)}
				</TableCell>
				{/* <TableCell align='right' className='font-semibold'>
					{formatIntlNumber(rows?.reduce((total, item) => total + item.original?.inspected_qty, 0) ?? 0)}
				</TableCell> */}
			</TableRow>
		</TableFooter>
	)
})

DataTableFooter.displayName = 'InboundOrderTableFooter'

export default InboundOrderTable
