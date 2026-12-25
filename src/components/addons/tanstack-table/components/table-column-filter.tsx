import type { Column } from '@tanstack/react-table'
import { useUpdate } from 'ahooks'
import { pick } from 'lodash-es'
import { Minus } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { DateRange } from 'react-day-picker'
import { useTranslation } from 'react-i18next'

import AutoComplete from '@components/customs/auto-complete'
import { Combobox } from '@components/ui/combobox'
import type { DebouncedInputProps } from '../../../customs/debounced-input'
import { DebouncedInput } from '../../../customs/debounced-input'
import { Div } from '../../../customs/div'
import { DropdownSelect } from '../../../customs/dropdown-select'
import { DateRangePicker } from '../../../ui/date-range-picker'
import { DEFAULT_ESTIMATE_SIZE } from '../constants'
import { useTableContext } from '../context/table.context'
import MultiSelectColumnFilter from './multi-select-column-filter'
import { NumberRangeFilter } from './number-range-filter'

type ColumnFilterProps<TData, TValue> = {
	column: Column<TData, TValue>
}

export function TableColumnFilter<TData, TValue>({ column }: ColumnFilterProps<TData, TValue>) {
	const { t } = useTranslation()
	const filterVariant = column.columnDef.meta?.filterVariant
	const columnFilterValue = column.getFilterValue()
	const [isAllFiltersCleared, setIsAllFiltersCleared] = useState(true)
	const { table, event$ } = useTableContext('table', 'event$')
	const rerender = useUpdate()

	event$.useSubscription((value) => {
		if (typeof value.isAllFiltersCleared === 'boolean') setIsAllFiltersCleared(value.isAllFiltersCleared)
	})

	const getFacetedUniqueValues = () => {
		try {
			return column.getFacetedUniqueValues()
		} catch {
			return new Map()
		}
	}

	const getSortedUniqueValues = () => {
		const facetedUniqueValues = getFacetedUniqueValues()
		const uniqueValues = Array.from(facetedUniqueValues?.keys())
		uniqueValues.sort((a, b) => {
			if (a === b) return 0
			return a > b ? 1 : -1
		})
		return uniqueValues
	}

	useEffect(() => {
		event$.emit(pick(table.getState(), ['rowSelection']))
	}, [columnFilterValue])

	// * Useful for server side filtering
	const metaUniqueValues = column.columnDef.meta?.facetedUniqueValues
	if (!column.columnDef.enableColumnFilter)
		return (
			<Div className='text-muted-foreground/50 flex h-full items-center justify-center px-2 text-xs font-medium select-none'>
				<Minus />
			</Div>
		)

	switch (filterVariant) {
		case 'range': {
			return <NumberRangeFilter column={column} />
		}
		case 'date': {
			const date = columnFilterValue as DateRange | undefined
			return (
				<DateRangePicker
					calendarProps={{
						defaultMonth: date?.from ?? new Date(),
						numberOfMonths: 1,
						selected: date,
						onSelect: (value) => {
							column.setFilterValue(value)
							rerender()
						}
					}}
					triggerProps={{
						className: 'border-none shadow-none hover:bg-background flex text-xs! font-medium'
					}}
				/>
			)
		}
		case 'select': {
			return (
				<DropdownSelect
					labelField='label'
					placeholder={t('ns_common:table.search_in_column')}
					valueField='value'
					datalist={
						Array.isArray(metaUniqueValues)
							? metaUniqueValues
							: getSortedUniqueValues()
									.filter((value) => Boolean(value))
									.map((value: any) => ({
										label: value,
										value: value
									}))
					}
					selectContentProps={{
						align: 'center',
						className: 'w-[calc(var(--radix-select-trigger-width)+4px)]'
					}}
					selectProps={{
						defaultValue: '',
						value: isAllFiltersCleared ? '' : (column.getFilterValue() as string),
						onValueChange: (value) => {
							column.setFilterValue(value)
						}
					}}
					selectTriggerProps={{
						className:
							'min-w-32 px-4 rounded-none border-none text-xs font-medium text-muted-foreground ring-0 focus:ring-0 outline-none shadow-none hover:text-foreground focus:border-none',
						tabIndex: 0,
						style: { height: DEFAULT_ESTIMATE_SIZE }
					}}
				/>
			)
		}
		case 'combobox': {
			return (
				<Combobox
					labelField='label'
					triggerProps={{ className: 'border-none shadow-none' }}
					value={(columnFilterValue ?? '') as string}
					valueField='value'
					contentProps={{
						align: 'center',
						sideOffset: 8,
						className: 'p-0 w-[calc(var(--radix-popover-trigger-width)+4px)]'
					}}
					datalist={
						Array.isArray(metaUniqueValues)
							? metaUniqueValues
							: getSortedUniqueValues()
									.filter((value) => Boolean(value))
									.map((value: any) => ({
										label: value,
										value: value
									}))
					}
					onSelect={(value) => {
						column.setFilterValue(value)
					}}
				/>
			)
		}
		case 'multi-select': {
			return (
				<MultiSelectColumnFilter
					value={(columnFilterValue ?? []) as string[]}
					datalist={
						Array.isArray(metaUniqueValues)
							? metaUniqueValues
							: getSortedUniqueValues()
									.filter((value) => Boolean(value))
									.map((value: any) => ({
										label: value,
										value: value
									}))
					}
					onValueChange={(value) => {
						column.setFilterValue(value)
					}}
				/>
			)
		}
		case 'autocomplete': {
			return (
				<AutoComplete
					className='border-none! shadow-none! placeholder:text-xs'
					labelField='label'
					placeholder={t('ns_common:table.search_in_column')}
					value={(columnFilterValue ?? '') as string}
					valueField='value'
					contentProps={{
						align: 'center',
						sideOffset: 8,
						className: 'p-0 w-[calc(var(--radix-popover-trigger-width)+4px)]'
					}}
					datalist={
						Array.isArray(metaUniqueValues)
							? metaUniqueValues
							: getSortedUniqueValues()
									.filter((value) => Boolean(value))
									.map((value: any) => ({
										label: value,
										value: value
									}))
					}
					onInput={(value) => {
						column.setFilterValue(value)
					}}
					onSelect={(value) => {
						column.setFilterValue(value)
					}}
				/>
			)
		}
		default: {
			return (
				<DebouncedInput
					debounce={column.columnDef.meta?.filterDebounce}
					id={column.id}
					placeholder={t('ns_common:table.search_in_column')}
					value={(isAllFiltersCleared ? '' : (columnFilterValue as DebouncedInputProps['value'])) ?? ''}
					onChange={(value) => column.setFilterValue(value)}
				/>
			)
		}
	}
}
