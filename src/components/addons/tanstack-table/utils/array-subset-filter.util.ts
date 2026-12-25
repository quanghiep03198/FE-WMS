import type { FilterFn } from '@tanstack/react-table'

export const arraySubsetFilter: FilterFn<any> = (row, columnId, selected: string[]) => {
	// đọc từ row.original để lọc theo code, không theo tên đã dịch
	const raw = (row.original[columnId] ?? []) as Array<string | { code: string }>
	if (raw.length === 0) return false

	const selectedSet = new Set(selected)
	return raw.every((item) => selectedSet.has(typeof item === 'string' ? item : item.code))
}

arraySubsetFilter.autoRemove = (value?: string[]) => !value?.length
