import type {
	ColumnFiltersState,
	ColumnOrderState,
	ExpandedState,
	GlobalFilterTableState,
	PaginationState,
	RowSelectionState,
	SortingState,
	Table
} from '@tanstack/react-table'
import {
	getCoreRowModel,
	getExpandedRowModel,
	getFacetedMinMaxValues,
	getFacetedRowModel,
	getFacetedUniqueValues,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	useReactTable
} from '@tanstack/react-table'
import { useDeepCompareEffect, useEventEmitter, useResetState } from 'ahooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import isEqual from 'react-fast-compare'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'
import type { StoreApi } from 'zustand'
import { create } from 'zustand'

import { Separator } from '../../ui/separator'
import { MemoizedTableRowCount, TableRowCount } from './components/row-count'
import DataTable from './components/table'
import DataTablePagination from './components/table-pagination'
import TableToolbar from './components/table-toolbar'
import { ROW_ACTIONS_COLUMN_ID, ROW_EXPANSION_COLUMN_ID, ROW_SELECTION_COLUMN_ID } from './constants'
import type { TableContextStore } from './context/table.context'
import { TableContext } from './context/table.context'
import { type DataTableProps, type TableFooterProps } from './types'
import { createArraySortingFn } from './utils/array-sort.util'
import { arraySubsetFilter } from './utils/array-subset-filter.util'
import { fuzzyFilter } from './utils/fuzzy-filter.util'
import { fuzzySort } from './utils/fuzzy-sort.util'
import { dateRangeFilter } from './utils/in-date-range-filter.util'
import { createLocaleSortingFn } from './utils/locale-sort.util'

/**
 * @author quanghiep03198
 * @description A highly customizable and feature-rich data grid component built with React and TanStack Table. Supports sorting, filtering, pagination, row selection, column resizing, row editting and more.
 * @param {DataTableProps<object>} props - DataTableProps
 * @returns {JSX.Element} A React component that renders a data grid with various features and customization options.
 */
const DataGrid: React.FC<DataTableProps> = ({
	data,
	caption,
	columns,
	loading,
	initialState = { rowSelection: {} },
	ref,
	containerProps,
	defaultFilterOpen = false,
	expanded = {},
	paginationProps = { variant: 'default' },
	toolbarProps,
	footerProps = { hidden: true } satisfies TableFooterProps,
	manualExpanding = false,
	manualPagination = false,
	manualSorting = false,
	manualFiltering = false,
	enableColumnResizing = true,
	enableRowSelection = false,
	enableHiding = true,
	enableColumnFilters = true,
	enableSorting = true,
	enableExpanding = true,
	enableColumnPinning = true,
	enableGlobalFilter = true,
	enableMultiSort = true,
	globalFilterFn = 'fuzzy',
	sorting,
	columnFilters,
	globalFilter,
	virtualizerOptions,
	border = 'all',
	onGlobalFilterChange,
	onColumnFiltersChange,
	renderSubComponent,
	getRowCanExpand,
	onPaginationChange,
	onSortingChange,
	onExpandedChange,
	onRowSelectionChange,
	...props
}) => {
	paginationProps.variant ??= 'default'
	const { i18n } = useTranslation()

	const originalData = useMemo(() => data ?? [], [data])

	// * Table states declaration

	const [_data, setData, resetData] = useResetState(originalData)
	const [_columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
	const [_sorting, setSorting] = useState<SortingState>([])
	const [_globalFilter, setGlobalFilter] = useState<GlobalFilterTableState['globalFilter']>('')
	const [_expanded, setExpanded] = useState<ExpandedState>({})
	const [autoResetPageIndex, setAutoResetPageIndex] = useState<boolean>(false)
	const [rowSelection, setRowSelection] = useState<RowSelectionState>(initialState?.rowSelection ?? {})
	const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([])
	const [editedRows, setEditedRows, resetEditedRows] = useResetState({})
	const [pagination, setPagination] = useState<PaginationState>(() =>
		initialState?.pagination
			? initialState.pagination
			: {
					pageIndex: 0,
					pageSize: 25
				}
	)

	const event$ = useEventEmitter<Record<string, unknown>>()
	const visibleColumns = columns.filter((col) => !col.meta?.hidden)

	// * Table declaration
	const table = useReactTable<Table<any>>({
		data: _data,
		columns: visibleColumns,
		initialState: {
			columnPinning: {
				left: [ROW_EXPANSION_COLUMN_ID, ROW_SELECTION_COLUMN_ID],
				right: [ROW_ACTIONS_COLUMN_ID]
			},
			expanded,
			columnOrder,
			sorting,
			globalFilter: '',
			columnFilters: [],
			pagination: {
				pageIndex: 0,
				pageSize: 20
			},
			...initialState
		},
		state: {
			sorting: manualSorting ? sorting : _sorting,
			columnFilters: manualFiltering ? columnFilters : _columnFilters,
			globalFilter: manualFiltering ? globalFilter : _globalFilter,
			expanded: manualExpanding ? expanded : _expanded,
			rowSelection,
			columnOrder,
			pagination: manualPagination
				? {
						pageIndex: (paginationProps?.page ?? 1) - 1,
						pageSize: paginationProps?.limit ?? 20
					}
				: pagination
		},
		manualPagination,
		manualSorting,
		manualFiltering,
		manualExpanding,
		enableColumnFilters,
		enableSorting,
		enableExpanding,
		enableGlobalFilter,
		enableColumnPinning,
		enableColumnResizing,
		enableMultiSort,
		enableHiding,
		filterFromLeafRows: false,
		columnResizeMode: 'onChange',
		sortingFns: {
			fuzzy: fuzzySort,
			array: createArraySortingFn(i18n.language),
			locale: createLocaleSortingFn(i18n.language)
		},
		filterFns: {
			fuzzy: fuzzyFilter,
			inDateRange: dateRangeFilter,
			subset: arraySubsetFilter
		},
		globalFilterFn: globalFilterFn,
		onPaginationChange: manualPagination ? onPaginationChange : setPagination,
		onSortingChange: manualSorting ? onSortingChange : setSorting,
		onColumnFiltersChange: manualFiltering ? onColumnFiltersChange : setColumnFilters,
		onGlobalFilterChange: manualFiltering ? onGlobalFilterChange : setGlobalFilter,
		onExpandedChange: manualExpanding ? onExpandedChange : setExpanded,
		onColumnOrderChange: setColumnOrder,
		onRowSelectionChange: (updateFn) => {
			setRowSelection(updateFn)
			if (typeof onRowSelectionChange === 'function') onRowSelectionChange(updateFn)
		},
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		getExpandedRowModel: getExpandedRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getFacetedRowModel: getFacetedRowModel(),
		getFacetedUniqueValues: getFacetedUniqueValues(),
		getFacetedMinMaxValues: getFacetedMinMaxValues(),
		getRowCanExpand,
		autoResetPageIndex,
		autoResetExpanded: false,
		meta: {
			editedRows,
			setEditedRows,
			updateRow: (rowIndex, columnId, value) => {
				// ? Skip page index reset until after next rerender
				setAutoResetPageIndex(false)
				setData((old) =>
					old.map((row, index) => {
						if (index === rowIndex) {
							const rowValues = old[rowIndex]
							return {
								...rowValues,
								[columnId]: value
							}
						}
						return row
					})
				)
			},
			discardChanges: (rowIndex) => {
				if (!rowIndex) {
					resetEditedRows()
					resetData()
					return
				}
				setData((old) => old.map((row, index) => (index === rowIndex ? originalData[rowIndex] : row)))
			},
			getUnsavedChanges: () => {
				return table
					.getRowModel()
					.flatRows.filter((row) => Object.keys(editedRows).some((id) => id === row.id))
					.map((row) => row.original)
			}
		},
		...props
		// getSubRows: (row) => row.subRows,
	})

	/**
	 * * Forward table instance to ref if provided
	 * * This is useful for parent components to access the table instance methods and properties
	 */
	useDeepCompareEffect(() => {
		if (ref && typeof ref === 'object' && 'current' in ref) {
			ref.current = table
		}
	}, [table.getState()])

	/**
	 * * Avoid infinite loop if data is empty
	 *
	 * @see {@link https://github.com/TanStack/table/issues/4566 | Github issue}
	 */
	useDeepCompareEffect(() => {
		if (!isEqual(data, _data) && Array.isArray(data)) setData(data)
	}, [data])

	/**
	 * * Emit event when all filters are cleared
	 */
	useEffect(() => {
		const isAllFiltersCleared = manualFiltering
			? columnFilters?.length === 0
			: _columnFilters?.length === 0 && _globalFilter?.length === 0

		event$.emit({ isAllFiltersCleared })
	}, [_globalFilter, _columnFilters, columnFilters])

	/**
	 * * Table context store
	 * * This store is used to provide the table instance and event emitter to the table context
	 */
	const store = useRef<StoreApi<TableContextStore>>(null)
	if (!store.current)
		store.current = create<TableContextStore>((set) => ({
			table,
			event$,
			filterOpen: !!defaultFilterOpen,
			setFilterOpen(value) {
				set((state) => {
					return { ...state, filterOpen: value }
				})
			}
		}))

	const { isResizingColumn } = table.getState().columnSizingInfo

	return (
		<TableContext.Provider value={store.current}>
			<DataTableWrapper data-border={border} style={{ contentVisibility: 'auto' }}>
				<TableToolbar {...{ ...toolbarProps }} />
				<DataTable
					caption={caption}
					columns={visibleColumns}
					containerProps={containerProps}
					footerProps={footerProps}
					getRowCanExpand={getRowCanExpand}
					loading={loading}
					renderSubComponent={renderSubComponent}
					virtualizerOptions={virtualizerOptions}
				/>
				<FooterGroup>
					{isResizingColumn ? (
						<MemoizedTableRowCount
							enableRowSelection={enableRowSelection}
							manualPagination={manualPagination}
							manualTotalDocs={paginationProps?.totalDocs ?? 0}
						/>
					) : (
						<TableRowCount
							enableRowSelection={enableRowSelection}
							manualPagination={manualPagination}
							manualTotalDocs={paginationProps?.totalDocs ?? 0}
						/>
					)}
					{paginationProps.variant === 'default' && (
						<Separator className='mx-3 h-6 w-0.5' orientation='vertical' />
					)}
					<DataTablePagination
						controlledPaginationProps={paginationProps}
						enableInputPageSize={paginationProps.enableInputPageSize}
						loading={loading}
						manualPagination={manualPagination}
						prefetch={paginationProps.prefetch}
						table={table}
						variant={paginationProps.variant}
						onPaginationChange={onPaginationChange}
					/>
				</FooterGroup>
			</DataTableWrapper>
		</TableContext.Provider>
	)
}

const DataTableWrapper: React.FC<React.ComponentProps<'div'>> = tw.div`
	contain-layout group/data-grid-wrapper space-y-2 max-w-full w-full overflow-x-hidden
	[&[data-border=bottom-only]_tr[data-role=data-grid-row]_td]:border-x-0! 
	[&[data-border=bottom-only]_tr[data-role=data-grid-row]_td]:shadow-none!
	[&[data-border=bottom-only]_tr[data-role=data-grid-row]_th]:border-x-0!
	[&[data-border=bottom-only]_tr[data-role=data-grid-row]_th]:shadow-none!
`
const FooterGroup: React.FC<React.ComponentProps<'div'>> =
	tw.div`flex items-center justify-between has-[nav[role=navigation][data-variant=default]]:justify-center sm:justify-center md:justify-center`

export default DataGrid
