// utils/sort-array.ts
import type { SortingFn } from '@tanstack/react-table'

export function createArraySortingFn<T>(locale: string): SortingFn<T> {
	const collator = new Intl.Collator(locale, { numeric: true })

	return (rowA, rowB, columnId) => {
		const a = rowA.getValue<string[] | undefined>(columnId) ?? []
		const b = rowB.getValue<string[] | undefined>(columnId) ?? []

		for (let i = 0; i < Math.min(a.length, b.length); i++) {
			const result = collator.compare(a[i], b[i])
			if (result !== 0) return result
		}
		return a.length - b.length
	}
}
