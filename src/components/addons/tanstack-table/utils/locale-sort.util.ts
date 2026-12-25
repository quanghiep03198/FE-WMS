import type { SortingFn } from '@tanstack/react-table'

export function createLocaleSortingFn<T>(locale: string): SortingFn<T> {
	const collator = new Intl.Collator(locale, {
		numeric: true,
		sensitivity: 'base'
	})

	return (rowA, rowB, columnId) =>
		collator.compare(
			rowA.getValue<string | undefined>(columnId) ?? '',
			rowB.getValue<string | undefined>(columnId) ?? ''
		)
}
