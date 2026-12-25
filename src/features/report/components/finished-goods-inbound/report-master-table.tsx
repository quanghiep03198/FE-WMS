import type { Table, Table as TTable } from '@tanstack/react-table'
import { createColumnHelper } from '@tanstack/react-table'
import { format } from 'date-fns'
import { isNil } from 'lodash-es'
import { ChevronDown, ChevronRight, ListCollapse, RefreshCcw } from 'lucide-react'
import { Fragment, useEffect, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import formatIntlNumber from '@common/utils/format-intl-number'
import { default as DataTable } from '@components/addons/tanstack-table'
import TableCellText from '@components/addons/tanstack-table/components/table-cell-text'
import { ROW_EXPANSION_COLUMN_ID } from '@components/addons/tanstack-table/constants'
import type { RenderSubComponent } from '@components/addons/tanstack-table/types'
import EllipsisList from '@components/customs/ellipsis-list'
import { Tooltip } from '@components/customs/tooltip'
import AutoRefreshToggle from '@components/shared/auto-refresh-toggle'
import SizeTable from '@components/shared/size-table'
import { Badge } from '@components/ui/badge'
import { Button } from '@components/ui/button'
import type { IInboundReport } from '@features/report/types'
import useMediaQuery from '@hooks/use-media-query'
import useQueryParams from '@hooks/use-query-params'
import { useGetInboundReport } from '../../hooks/finished-goods-inbound/use-inbound-report-request'
import DownloadExcelDropdown from './download-excel-dropdown'
import ReportTableSummary from './report-table-summary'

export type UrlQueryParams = {
	'date:eq': string
	'auto-refresh': number | false
}

type TranslatedInboundReport = Omit<IInboundReport, 'assembly_line'> & { assembly_line: Nullish<string> }

const InboundReportMasterTable: React.FC = () => {
	const { searchParams } = useQueryParams<UrlQueryParams>({
		'date:eq': format(new Date(), 'yyyy-MM-dd'),
		'auto-refresh': false
	})
	const isLargeScreen = useMediaQuery('(min-width: 1024px)')
	const { data, isLoading, refetch } = useGetInboundReport(searchParams)
	const { t, i18n } = useTranslation()
	const dataTableRef = useRef<TTable<IInboundReport>>(null)
	const columnHelper = createColumnHelper<TranslatedInboundReport>()

	const translatedData: Array<TranslatedInboundReport> = useMemo(() => {
		if (!data) return []

		return data?.map<TranslatedInboundReport>((item) => ({
			...item,
			assembly_line: item.assembly_line?.name?.[i18n.language]
		}))
	}, [data, i18n.language])

	const facetedUniqueAssemblyLines = useMemo(() => {
		return Array.from(new Set(translatedData.map((item) => item.assembly_line))).map((value) => ({
			value,
			label: value
		}))
	}, [translatedData])

	const facetedUniqStorageLocations = useMemo(() => {
		return Array.from(new Set(translatedData.flatMap((item) => item.storage_locations ?? []))).map((location) => ({
			value: location,
			label: location
		}))
	}, [translatedData])

	useEffect(() => {
		if (dataTableRef.current)
			dataTableRef.current.setColumnFilters((values) => values.filter((col) => col.id !== 'assembly_line'))
	}, [translatedData, i18n.language])

	useEffect(() => {
		if (dataTableRef.current) dataTableRef.current.toggleAllRowsExpanded(false)
	}, [translatedData])

	const columns = useMemo(
		() => [
			columnHelper.display({
				id: ROW_EXPANSION_COLUMN_ID,
				header: ({ table }) => (
					<Tooltip message={t('ns_common:actions.fold')} triggerProps={{ asChild: true }}>
						<button
							className='text-muted-foreground hover:text-foreground absolute inset-0 flex h-full w-full items-center justify-center transition-colors duration-200'
							onClick={() => table.toggleAllRowsExpanded(false)}>
							<ListCollapse size={18} />
						</button>
					</Tooltip>
				),
				size: 50,
				maxSize: 50,
				enableHiding: false,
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
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				meta: { filterVariant: 'autocomplete' },
				filterFn: 'includesString'
			}),
			columnHelper.accessor('factory_shoes_style', {
				header: t('ns_erp:fields.factory_shoes_style'),
				enableColumnFilter: true,
				enableSorting: true,
				enableHiding: false,
				enablePinning: true,
				meta: { filterVariant: 'autocomplete' },
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('color_sn', {
				header: t('ns_erp:fields.color_sn'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				meta: { filterVariant: 'autocomplete' },
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('assembly_line', {
				header: t('ns_erp:fields.assembly_dept_name'),
				enableColumnFilter: true,
				enableSorting: true,
				sortingFn: 'locale',
				sortUndefined: 'last',
				meta: { filterVariant: 'select', facetedUniqueValues: facetedUniqueAssemblyLines },
				cell: ({ getValue }) => {
					const value = getValue()
					return (
						<Badge className='max-h-fit font-normal whitespace-nowrap' variant='outline'>
							{value}
						</Badge>
					)
				}
			}),
			columnHelper.accessor('storage_locations', {
				header: t('ns_warehouse:fields.storage_name'),
				enableColumnFilter: true,
				enableSorting: true,
				sortingFn: 'array',
				sortUndefined: 'last',
				meta: { filterVariant: 'multi-select', facetedUniqueValues: facetedUniqStorageLocations },
				filterFn: 'subset',
				cell: ({ getValue }) => {
					return (
						<EllipsisList
							data={getValue()}
							threshhold={3}
							template={({ data }) =>
								data && (
									<Badge className='whitespace-nowrap' variant='secondary'>
										{data}
									</Badge>
								)
							}
						/>
					)
				}
			}),
			columnHelper.accessor('order_qty', {
				header: t('ns_erp:fields.order_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.accessor('daily_inbound_qty', {
				header: t('ns_erp:fields.daily_inbound_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.accessor('accumulated_qty', {
				header: t('ns_erp:fields.accumulated_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.display({
				id: 'missing_qty',
				header: t('ns_erp:fields.missing_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ row }) => {
					const { order_qty, accumulated_qty } = row.original
					return !isNil(order_qty) && order_qty > 0 ? formatIntlNumber(order_qty - accumulated_qty) : 0
				}
			})
		],
		[i18n.language, facetedUniqStorageLocations, facetedUniqueAssemblyLines]
	)

	return (
		<DataTable
			columns={columns}
			data={translatedData}
			enableColumnResizing={true}
			enableExpanding={true}
			getRowId={(originalRow: IInboundReport) => originalRow.mo_no + '/' + originalRow.assembly_line}
			loading={isLoading}
			ref={dataTableRef as React.RefObject<Table<IInboundReport>>}
			containerProps={{
				style: { height: 'calc(var(--outlet-wrapper-height) - 14rem)' }
			}}
			footerProps={{
				slot: () => <ReportTableSummary data={data ?? []} />
			}}
			renderSubComponent={
				(({ row }) => {
					return <SizeTable data={row.original?.size_ledger} />
				}) satisfies RenderSubComponent<IInboundReport>
			}
			toolbarProps={{
				slotLeft: () => <AutoRefreshToggle />,
				slotRight: () => (
					<Fragment>
						{!isLargeScreen && <DownloadExcelDropdown />}
						<Tooltip message={t('ns_common:actions.reload')} triggerProps={{ asChild: true }}>
							<Button size='icon' variant='outline' onClick={() => refetch()}>
								<RefreshCcw />
							</Button>
						</Tooltip>
					</Fragment>
				)
			}}
		/>
	)
}

export default InboundReportMasterTable
