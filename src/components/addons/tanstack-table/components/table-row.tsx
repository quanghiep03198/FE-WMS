import { flexRender } from '@tanstack/react-table'
import type { Row } from '@tanstack/react-table'
import { useMemoizedFn } from 'ahooks'
import { Fragment, memo } from 'react'

import { cn } from '@common/utils/cn'
import { Div } from '@components/customs/div'
import { Collapsible, CollapsibleContent } from '@components/ui/collapsible'
import { TableCell, TableRow } from '../../../ui/table'
import { useTableContext } from '../context/table.context'
import { getStickyOffsetPosition } from '../utils/table.util'
import { type TableBodyProps } from './table-body'

type VirtualTableRowProps = Pick<TableBodyProps, 'renderSubComponent'> & {
	isScrolling?: boolean
	row: Row<any>
	index: number
}

const VirtualTableRow: React.FC<VirtualTableRowProps> = ({ row, isScrolling, index, renderSubComponent }) => {
	'use no memo'

	const { table } = useTableContext('table')
	const computeStickyOffsetPosition = useMemoizedFn(getStickyOffsetPosition)

	const isSelected = row.getIsSelected()
	const isExpanded = row.getIsExpanded()

	return (
		<Fragment>
			<TableRow
				aria-expanded={isExpanded}
				aria-selected={isSelected}
				className={cn('group h-(--row-height,40px)', isScrolling && 'will-change-scroll')}
				data-index={index}
				data-role='data-grid-row'>
				{row.getVisibleCells().map((cell) => {
					return (
						<TableCell
							align={cell.column.columnDef.meta?.align}
							className='has-[input]:p-0'
							data-role='data-grid-cell'
							key={cell.id}
							style={{
								width: `var(--column-${cell.column.id}-size)`,
								...computeStickyOffsetPosition(cell.column)
							}}
							{...cell.column.columnDef?.meta?.tableCellProps}>
							<Div align={cell.column.columnDef.meta?.align} className='line-clamp-1'>
								{flexRender(cell.column.columnDef.cell, cell.getContext())}
							</Div>
						</TableCell>
					)
				})}
			</TableRow>
			{/* Sub-component */}
			{typeof renderSubComponent === 'function' && (
				<TableRow className='w-full' data-role='expandable-row'>
					<TableCell
						aria-expanded={isExpanded}
						className='border-none p-0 aria-expanded:border-b aria-expanded:shadow-[inset_0_0px_4px_#17171725]'
						colSpan={row.getVisibleCells().length}>
						<Collapsible open={isExpanded}>
							<CollapsibleContent className='group/detail bg-secondary/50 sticky left-0 w-[100cqw] scrollbar-gutter-stable overflow-auto'>
								<Div className='p-3'>{renderSubComponent({ table, row })}</Div>
							</CollapsibleContent>
						</Collapsible>
					</TableCell>
				</TableRow>
			)}
		</Fragment>
	)
}

const VirtualPlaceholderRow: React.FC<React.ComponentProps<'td'>> = memo((props) => {
	return (
		<tr role='placeholder-row' style={props.style}>
			<td colSpan={props.colSpan} />
		</tr>
	)
})

VirtualPlaceholderRow.displayName = 'VirtualPlaceholderRow'

const MemoizedVirtualTableRow = memo(VirtualTableRow, (_, nextProps) => nextProps.isScrolling)

export { MemoizedVirtualTableRow, VirtualPlaceholderRow }
