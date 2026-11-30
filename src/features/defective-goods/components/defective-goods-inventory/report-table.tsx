import { default as DataTable } from '@components/addons/tanstack-table'
import TableCellText from '@components/addons/tanstack-table/components/table-cell-text'
import { ROW_EXPANSION_COLUMN_ID } from '@components/addons/tanstack-table/constants'
import EllipsisList from '@components/customs/ellipsis-list'
import { Tooltip } from '@components/customs/tooltip'
import { Typography } from '@components/customs/typography'
import SizeTable from '@components/shared/size-table'
import { Badge } from '@components/ui/badge'
import { Button } from '@components/ui/button'
import { createColumnHelper } from '@tanstack/react-table'
import { split } from 'lodash-es'
import { ChevronDown, ChevronRight, ListCollapse, RefreshCcw } from 'lucide-react'
import { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { TRANSLATED_DEFECTIVE_CATEGORY } from '../../constants/enums'
import { useDefectiveCategoryList } from '../../hooks/use-defective-category-list'
import { useGetDefectiveGoodsInventoryQuery } from '../../hooks/use-defective-goods-request'
import { useGetCategoriesQty } from '../../hooks/use-get-category-qty'
import { useGetUniqStorageLocation } from '../../hooks/use-get-uniq-storage-location'
import type { IDefectiveGoodsInventory } from '../../types'
import ReportTableSummary from '../report-table-footer'

const DefectiveGoodsInventoryTable: React.FC = () => {
	const { data, isLoading, refetch } = useGetDefectiveGoodsInventoryQuery()
	const summaryData = useGetCategoriesQty(data!)
	const { t, i18n } = useTranslation()
	const columnHelper = createColumnHelper<IDefectiveGoodsInventory>()
	const defectiveCategoryList = useDefectiveCategoryList()
	const factedUniqueStorageLocations = useGetUniqStorageLocation(data!)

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
			columnHelper.accessor('brand_name', {
				header: t('ns_erp:fields.brand_name'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('po', {
				header: t('ns_erp:fields.po'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('mo_no', {
				header: t('ns_erp:fields.mo_no'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				filterFn: 'includesString',
				cell: TableCellText
			}),
			columnHelper.accessor('cust_shoes_style', {
				header: t('ns_erp:fields.cust_shoes_style'),
				enableColumnFilter: true,
				enableSorting: true,
				enableHiding: false,
				enablePinning: true,
				filterFn: 'fuzzy',
				cell: TableCellText
			}),
			columnHelper.accessor('factory_shoes_style', {
				header: t('ns_erp:fields.factory_shoes_style'),
				enableColumnFilter: true,
				enableSorting: true,
				enableHiding: false,
				enablePinning: true,
				filterFn: 'fuzzy',
				cell: TableCellText
			}),
			columnHelper.accessor('color_sn', {
				header: t('ns_erp:fields.color_sn'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				filterFn: 'fuzzy',
				cell: TableCellText
			}),
			columnHelper.accessor('shoe_source', {
				header: t('ns_erp:fields.shoe_source'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableResizing: true,
				filterFn: 'fuzzy',
				cell: ({ getValue }) => {
					const value = getValue()
					if (value) return t(`ns_inoutbound:shoes_source.${value}`)
					return (
						<Typography color='muted' variant='small'>
							{t('ns_common:titles.unknown')}
						</Typography>
					)
				}
			}),
			columnHelper.accessor('defective_category', {
				header: t('ns_erp:fields.category'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				enableHiding: false,
				filterFn: 'equalsString',
				meta: {
					filterVariant: 'select',
					facetedUniqueValues: defectiveCategoryList
				},
				cell: ({ getValue }) => {
					const value = getValue()
					if (!value) return t('ns_common:titles.unknown')
					return t(TRANSLATED_DEFECTIVE_CATEGORY[value], { ns: 'ns_inoutbound' })
				}
			}),
			columnHelper.accessor('storage_location', {
				header: t('ns_warehouse:fields.storage_name'),
				enableColumnFilter: true,
				enableSorting: true,
				filterFn: 'arrIncludesSome',
				meta: { filterVariant: 'multi-select', facetedUniqueValues: factedUniqueStorageLocations },
				cell: ({ getValue }) => {
					const value = getValue<string | null>()
					if (typeof value !== 'string' || !value) return t('ns_common:titles.unknown')
					return (
						<EllipsisList
							data={split(value, ',').sort((a: string, b: string) => a.localeCompare(b)) as string[]}
							threshhold={3}
							template={({ data }) => (
								<Badge className='whitespace-nowrap' variant='secondary'>
									{data.trim()}
								</Badge>
							)}
						/>
					)
				}
			}),
			columnHelper.accessor('total_qty', {
				header: t('ns_erp:fields.actual_inventory_qty'),
				enableColumnFilter: true,
				enableSorting: true,
				enablePinning: true,
				meta: { filterVariant: 'range', align: 'right' },
				filterFn: 'inNumberRange',
				cell: ({ row }) => {
					if (!Array.isArray(row.original.size_ledger)) return 0
					return row.original.size_ledger.reduce((acc, curr) => acc + curr.qty, 0)
				}
			})
		],
		[i18n.language]
	)

	const renderSubComponent = useCallback(
		({ row }) => {
			return (
				<SizeTable
					data={row.original.size_ledger}
					total={
						Array.isArray(row.original.size_ledger)
							? row.original.size_ledger.reduce((acc, curr) => acc + curr.qty, 0)
							: 0
					}
				/>
			)
		},
		[data]
	)

	return (
		<DataTable
			columns={columns}
			data={data}
			enableColumnResizing={true}
			enableExpanding={true}
			loading={isLoading}
			renderSubComponent={renderSubComponent}
			containerProps={{
				style: { height: 'calc(var(--outlet-wrapper-height) - 12rem - 2 * var(--row-height))' }
			}}
			footerProps={{
				slot: () => <ReportTableSummary summaryData={summaryData} />
			}}
			toolbarProps={{
				slotRight: () => (
					<Tooltip message={t('ns_common:actions.reload')} triggerProps={{ asChild: true }}>
						<Button size='icon' variant='outline' onClick={() => refetch()}>
							<RefreshCcw />
						</Button>
					</Tooltip>
				)
			}}
		/>
	)
}

export default DefectiveGoodsInventoryTable
