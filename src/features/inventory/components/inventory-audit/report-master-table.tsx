import { useQueryClient } from '@tanstack/react-query'
import type { ExpandedState, Table } from '@tanstack/react-table'
import { createColumnHelper } from '@tanstack/react-table'
import { useResetState } from 'ahooks'
import { format } from 'date-fns'
import { saveAs } from 'file-saver'
import { pick } from 'lodash-es'
import { ChevronDown, ChevronRight, Download, ListCollapse, RefreshCcw } from 'lucide-react'
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { TRANSLATED_FACTORY } from '@common/constants/constants'
import type { FactoryCode } from '@common/constants/enums'
import env from '@common/utils/env'
import formatIntlNumber from '@common/utils/format-intl-number'
import { default as DataTable } from '@components/addons/tanstack-table'
import {
	IndeterminateCheckbox,
	RowSelectionCheckbox
} from '@components/addons/tanstack-table/components/row-selection-checkbox'
import TableCellText from '@components/addons/tanstack-table/components/table-cell-text'
import { ROW_EXPANSION_COLUMN_ID, ROW_SELECTION_COLUMN_ID } from '@components/addons/tanstack-table/constants'
import { useTableContext } from '@components/addons/tanstack-table/context/table.context'
import type { RenderSubComponentProps } from '@components/addons/tanstack-table/types'
import { Div } from '@components/customs/div'
import EllipsisList from '@components/customs/ellipsis-list'
import { Tooltip } from '@components/customs/tooltip'
import { Typography } from '@components/customs/typography'
import { Badge } from '@components/ui/badge'
import { Button } from '@components/ui/button'
import { InventoryService } from '@features/inventory/services/inventory.service'
import type { IMonthlyInventoryAudit } from '@features/inventory/types'
import useQueryParams from '@hooks/use-query-params'
import type { MonthlyInventoryAuditData } from '../../hooks/use-inventory-audit-request'
import { InventoryAuditQueryKeys, useGetInventoryAuditReport } from '../../hooks/use-inventory-audit-request'
import CheckoutInventoryAuditConfirmDialog from './checkout-confirm-dialog'
import { InventoryReportDetailTable } from './report-detail-table'
import DataTableSummary from './report-summary-table'

export const InventoryReportMasterTable: React.FC = () => {
	const { searchParams } = useQueryParams<{ 'month:eq': string }>({ 'month:eq': format(new Date(), 'yyyy-MM') })

	const { data, isLoading } = useGetInventoryAuditReport(searchParams)
	const { t, i18n } = useTranslation()
	const dataTableRef = useRef<Table<MonthlyInventoryAuditData>>(null)
	const columnHelper = createColumnHelper<MonthlyInventoryAuditData>()
	const [expanded, setExpanded, resetExpanded] = useResetState<ExpandedState>({})

	const isPlaceholder = data?.isPlaceholder ?? false
	const inventoryData: Array<MonthlyInventoryAuditData> = Array.isArray(data?.values) ? data.values : []

	const facetedUniqStorageLocations = useMemo(() => {
		return Array.from(
			new Set(
				inventoryData
					.filter((item) => Array.isArray(item.storage_locations) && item.storage_locations.length > 0)
					.flatMap((item) => item.storage_locations ?? [])
			)
		).map((location) => ({
			value: location,
			label: location
		}))
	}, [inventoryData])

	useEffect(() => {
		if (dataTableRef.current) dataTableRef.current.toggleAllRowsExpanded(false)
	}, [data])

	useEffect(() => {
		resetExpanded()
	}, [searchParams['month:eq']])

	const renderSubComponents = useCallback(
		({ row }: RenderSubComponentProps<IMonthlyInventoryAudit>): React.ReactElement => (
			<InventoryReportDetailTable
				canUpdate={row.original.inventory_closure_status === 'pending'}
				data={row.original?.size_ledger}
				queries={pick(row.original, ['mo_no', 'year_month'])}
			/>
		),
		[]
	)

	const columns = useMemo(
		() => [
			columnHelper.display({
				id: ROW_EXPANSION_COLUMN_ID,
				header: () => (
					<Tooltip message={t('ns_common:actions.fold')} triggerProps={{ asChild: true }}>
						<button
							className='text-muted-foreground hover:text-foreground absolute inset-0 flex h-full w-full items-center justify-center transition-colors duration-200'
							onClick={() => resetExpanded()}>
							<ListCollapse size={18} />
						</button>
					</Tooltip>
				),
				size: 50,
				maxSize: 50,
				enableResizing: false,
				meta: { align: 'left' },
				cell: ({ row }) => (
					<button
						className='absolute inset-0 flex h-full w-full items-center justify-center'
						onClick={() => setExpanded({ [row.original.mo_no]: !row.getIsExpanded() })}>
						{row.getIsExpanded() ? <ChevronDown /> : <ChevronRight />}
					</button>
				)
			}),
			columnHelper.display({
				id: ROW_SELECTION_COLUMN_ID,
				header: (props) => <IndeterminateCheckbox {...props} />,
				cell: (props) => <RowSelectionCheckbox {...props} />,
				size: 50,
				maxSize: 50,
				enableSorting: false,
				enableHiding: false,
				enableResizing: false,
				enablePinning: false
			}),
			columnHelper.accessor('brand_name', {
				header: t('ns_erp:fields.brand_name'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'select' },
				filterFn: 'equals',
				cell: TableCellText
			}),
			columnHelper.accessor('mo_no', {
				header: t('ns_erp:fields.mo_no'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'autocomplete' },
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('factory_shoes_style', {
				header: t('ns_erp:fields.factory_shoes_style'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'autocomplete' },
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('cust_shoes_style', {
				header: t('ns_erp:fields.cust_shoes_style'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				minSize: 250,
				meta: { filterVariant: 'autocomplete' },
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('color_sn', {
				header: t('ns_erp:fields.color_sn'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'autocomplete' },
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('storage_locations', {
				header: t('ns_warehouse:fields.storage_name'),
				enableColumnFilter: true,
				enableSorting: true,
				enableResizing: false,
				size: 260,
				sortingFn: 'array',
				filterFn: 'subset',
				meta: { filterVariant: 'multi-select', facetedUniqueValues: facetedUniqStorageLocations },
				cell: ({ getValue }) => {
					const value = getValue()
					if (!Array.isArray(value))
						return (
							<Typography color='muted' variant='small'>
								{t('ns_common:titles.unknown')}
							</Typography>
						)
					return (
						<EllipsisList
							data={value.filter((item) => !!item).sort((a, b) => a?.localeCompare?.(b))}
							threshhold={2}
							template={({ data }) => (
								<Badge className='whitespace-nowrap' variant='secondary'>
									{data?.trim?.()}
								</Badge>
							)}
						/>
					)
				}
			}),
			columnHelper.accessor('order_qty', {
				header: t('ns_erp:fields.order_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',

				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.accessor('beginning_inventory_qty', {
				header: t('ns_erp:fields.total_init_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.accessor('total_stocked_in_qty', {
				header: t('ns_erp:fields.inbound_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.accessor('total_shipped_out_qty', {
				header: t('ns_erp:fields.outbound_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.accessor('total_supplemental_qty', {
				header: t('ns_erp:fields.actual_inventory_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			}),
			columnHelper.accessor('final_inventory_qty', {
				header: t('ns_erp:fields.final_inventory_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ getValue }) => formatIntlNumber(getValue())
			})
		],
		[data, facetedUniqStorageLocations, i18n.language]
	)

	return (
		<Div className='relative space-y-10'>
			<DataTable
				columns={columns}
				data={inventoryData}
				enableColumnResizing={true}
				enableExpanding={true}
				enableRowSelection={true}
				expanded={expanded}
				footerProps={{ slot: () => <DataTableSummary data={inventoryData} isLoading={isLoading} /> }}
				getRowCanExpand={() => true}
				getRowId={(originalRow: MonthlyInventoryAuditData) => originalRow.mo_no}
				loading={isLoading}
				manualExpanding={true}
				ref={dataTableRef as React.RefObject<Table<MonthlyInventoryAuditData>>}
				renderSubComponent={renderSubComponents}
				virtualizerOptions={{ enabled: false }}
				containerProps={{
					className:
						'xxl:h-[calc(var(--outlet-wrapper-height)-2*var(--row-height)-2*var(--outlet-padding)-10.5rem)] h-[calc(var(--outlet-wrapper-height)-2*var(--row-height)-2*var(--outlet-padding)-9rem)]'
				}}
				toolbarProps={{
					slotLeft: () => (
						<CheckoutInventoryAuditConfirmDialog
							isClosed={Boolean(data?.isClosed)}
							isLoading={isLoading}
							isPlaceholder={isPlaceholder}
							isRollbackEligible={Boolean(data?.isRollbackEligible)}
						/>
					),
					slotRight: () => (
						<DataTableSlotRight downloadable={Array.isArray(data?.values) && data.values.length > 0} />
					)
				}}
			/>
		</Div>
	)
}

const DataTableSlotRight = ({ downloadable }: { downloadable: boolean }) => {
	const { t } = useTranslation()
	const { table } = useTableContext('table')
	const { searchParams } = useQueryParams<{ 'month:eq': string }>()
	const queryClient = useQueryClient()
	const [isDownloading, setIsDownloading] = useState<boolean>(false)

	const selectedRows = table.getSelectedRowModel().rows

	const handleDownloadExcel = useCallback(async () => {
		setIsDownloading(true)
		const id = toast.loading(t('ns_common:notification.downloading'))
		try {
			const blob = await InventoryService.downloadInventoryAuditReport({
				...pick(searchParams, 'month:eq'),
				'mo_no:in': selectedRows.map((row) => row.original.mo_no).join(',')
			})
			saveAs(
				blob,
				t('ns_inoutbound:titles.file_monthly_inventory_report', {
					factory: t(TRANSLATED_FACTORY[env<FactoryCode>('VITE_APP_TENANT')], {
						ns: 'ns_common',
						defaultValue: null
					}),
					month: searchParams['month:eq'],
					defaultValue: `Monthly Inventory Report ~ ${searchParams['month:eq']}`
				}) + '.xlsx'
			)
			toast.success(t('ns_common:notification.success'), { id })
		} catch {
			toast.error(t('ns_common:notification.error'), { id })
		} finally {
			setIsDownloading(false)
		}
	}, [selectedRows])

	return (
		<Fragment>
			<Tooltip message={`${t('ns_common:actions.export')} Excel`} triggerProps={{ asChild: true }}>
				<Button
					disabled={!downloadable || isDownloading}
					size='icon'
					variant='outline'
					onClick={() => handleDownloadExcel()}>
					<Download />
				</Button>
			</Tooltip>
			<Tooltip message={t('ns_common:actions.reload')} triggerProps={{ asChild: true }}>
				<Button
					size='icon'
					variant='outline'
					onClick={() =>
						queryClient.refetchQueries({
							predicate: (query) =>
								query.queryKey.some((queryKey) => queryKey === InventoryAuditQueryKeys.INVENTORY_AUDIT)
						})
					}>
					<RefreshCcw />
				</Button>
			</Tooltip>
		</Fragment>
	)
}

InventoryReportMasterTable.displayName = 'InventoryReportDataTable'
