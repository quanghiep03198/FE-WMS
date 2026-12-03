import { flexRender } from '@tanstack/react-table'
import type { Row } from '@tanstack/react-table'
import type { VirtualItem } from '@tanstack/react-virtual'
import React, { memo } from 'react'

import { TableCell, TableRow } from '@components/ui/table'
import type { IDefectiveGoods } from '@features/defective-goods/types'

export const DataTableRow: React.FC<{
	row: Row<IDefectiveGoods>
	virtualRow: VirtualItem
}> = ({ row, virtualRow }) => {
	'use no memo'

	return (
		<TableRow className='group' style={{ width: '100%', height: virtualRow.size }}>
			{row.getVisibleCells().map((cell) => {
				const { columnDef } = cell.column
				return (
					<TableCell
						align={columnDef.meta?.align ?? 'left'}
						key={cell.id}
						style={{ width: `var(--column-${cell.column.id}-size)` }}>
						<span className='line-clamp-1 text-ellipsis'>{flexRender(columnDef.cell, cell.getContext())}</span>
					</TableCell>
				)
			})}
		</TableRow>
	)
}

export const MemoizedDataTableRow = memo(DataTableRow)
