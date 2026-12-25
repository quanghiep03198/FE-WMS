import type { NumberRangeFilterProps } from '@components/addons/tanstack-table/components/number-range-filter'
import type { DebouncedInputProps } from '@components/customs/debounced-input'
import type { DropdownSelectProps, MultiSelectProps, TableCell } from '@components/ui'
import type { DateRangePickerProps } from '@components/ui/date-range-picker'

import '@tanstack/react-table'

import type { Row, RowData } from '@tanstack/react-table'

declare module '@tanstack/react-table' {
	type FilterComponentProps = {
		['text']?: DebouncedInputProps<any>
		['range']?: NumberRangeFilterProps<any>
		['select']?: DropdownSelectProps<any>
		['date']?: DateRangePickerProps<any>
		['multi-select']?: MultiSelectProps<any>
	}

	export type ColumnFilterVariant = 'text' | 'range' | 'select' | 'date' | 'multi-select' | 'autocomplete' | 'combobox'

	interface ColumnMeta {
		facetedUniqueValues?: Array<Record<'label' | 'value', any>>
		filterVariant?: ColumnFilterVariant
		filterDebounce?: number
		disableFacetedRangeLimits?: boolean
		filterComponentProps?: FilterComponentProps[FilterComponentProps]
		title?: string
		hidden?: boolean
		sticky?: 'left' | 'right'
		rowSpan?: number
		align?: 'left' | 'center' | 'right'
		cellDataType?: 'text' | 'number' | 'date' | 'boolean'
		tableCellProps?: React.ComponentProps<typeof TableCell>
		validate?: (value: any) => boolean
	}

	interface ColumnMetaWithFilterProps<
		TData extends RowData,
		TValue,
		Variant extends ColumnFilterVariant
	> extends ColumnMeta<TData, TValue> {
		filterComponentProps?: Partial<FilterComponentProps[Variant]>
	}

	interface TableMeta<TData extends RowData> {
		editedRows: Record<Row<TData>['id'], boolean>
		setEditedRows: React.Dispatch<React.SetStateAction<Record<Row<TData>['id'], boolean>>>
		updateRow: (rowIndex: number, columnId: string, value: unknown) => void
		discardChanges: (rowIndex?: number) => void
		getUnsavedChanges: () => TData[]
	}

	//add fuzzy filter to the filterFns
	interface FilterFns {
		fuzzy?: FilterFn<unknown>
		inDateRange?: FilterFn<any>
		subset?: FilterFn<any>
	}

	interface SortingFns {
		fuzzy: SortingFn<unknown>
		locale: SortingFn<Unknown>
		array: SortingFn<unknown>
	}

	interface FilterMeta {
		itemRank: RankingInfo
	}
}
