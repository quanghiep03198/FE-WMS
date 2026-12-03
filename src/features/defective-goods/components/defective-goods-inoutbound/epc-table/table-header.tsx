import { flexRender } from '@tanstack/react-table'
import type { Table } from '@tanstack/react-table'
import { Fragment, memo } from 'react'

import { cn } from '@common/utils/cn'
import { Separator } from '@components/ui/separator'
import { TableHead, TableHeader, TableRow } from '@components/ui/table'
import type { IDefectiveGoods } from '@features/defective-goods/types'
import { TableColumnFilter } from './table-column-filter'

export const DataTableHeader: React.FC<{ table: Table<IDefectiveGoods> }> = ({ table }) => {
	'use no memo'

	return (
		<TableHeader className='bg-background sticky top-0 z-50 [&_tr]:h-(--row-height)'>
			{table.getHeaderGroups().map((headerGroup) => (
				<Fragment key={headerGroup.id}>
					<TableRow>
						{headerGroup.headers.map((header) => {
							const { columnDef } = header.column
							return (
								<TableHead
									align={columnDef.meta?.align ?? 'left'}
									className='group border-b-border bg-accent/50 text-accent-foreground relative z-20 border-b'
									colSpan={header.colSpan}
									key={header.id}
									style={{ width: `var(--header-${header?.id}-size)` }}>
									{header.isPlaceholder ? null : (
										<span className='line-clamp-1'>{flexRender(columnDef.header, header.getContext())}</span>
									)}
									<Separator
										className={cn(
											'bg-border absolute inset-y-0 right-0 z-50 h-(--row-height) w-1 cursor-col-resize touch-none opacity-0 transition-opacity duration-500 select-none group-hover:opacity-100',
											header.column.getCanResize() && 'hover:bg-primary',
											header.column.getIsResizing() && 'bg-primary opacity-10'
										)}
										onDoubleClick={() => header.column.resetSize()}
										onMouseDown={header.getResizeHandler()}
										onTouchMove={header.getResizeHandler()}
										onTouchStart={header.getResizeHandler()}
									/>
								</TableHead>
							)
						})}
					</TableRow>
					<TableRow>
						{headerGroup.headers.map((header) => {
							const { columnDef } = header.column
							return (
								<TableHead
									align={columnDef.meta?.align}
									className='border-b-border bg-table-head text-table-head-foreground border-b'
									key={header.id}
									style={{ width: header.getSize(), padding: 0 }}>
									<TableColumnFilter column={header.column} table={table} />
								</TableHead>
							)
						})}
					</TableRow>
				</Fragment>
			))}
		</TableHeader>
	)
}

export const MemoizedDataTableHeader = memo(DataTableHeader)
