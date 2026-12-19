import { Skeleton } from '@components/ui/skeleton'
import { TableCell, TableRow } from '../../../ui/table'
import { useTableContext } from '../context/table.context'
import { getStickyOffsetPosition } from '../utils/table.util'

const DataTableBodyLoading: React.FC = () => {
	const { table } = useTableContext('table')

	const preRenderRows = Array.from(new Array(10), (_, index) => index)
	const preRenderColumns = table.getAllLeafColumns()

	return preRenderRows.map((rowIndex) => (
		<TableRow data-role='data-grid-row' key={rowIndex}>
			{preRenderColumns.map((column, columnIndex) => {
				return (
					<TableCell
						key={`${rowIndex}-${columnIndex}`}
						style={{
							...getStickyOffsetPosition(column),
							width: `var(--column-${column?.id}-size)`,
							height: 'var(--row-height)'
						}}>
						<Skeleton className='h-[calc(var(--row-height)/4)]' variant='shimmer' />
					</TableCell>
				)
			})}
		</TableRow>
	))
}

export default DataTableBodyLoading
