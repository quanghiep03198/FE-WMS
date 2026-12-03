import { useVirtualizer } from '@tanstack/react-virtual'
import { useMemoizedFn, useResetState } from 'ahooks'
import { sortBy } from 'lodash-es'
import { useMemo, useRef } from 'react'

import { cn } from '@common/utils/cn'
import formatIntlNumber from '@common/utils/format-intl-number'
import { Div } from '@components/customs/div'
import { Table } from '@components/ui/table'
import type { OrderItem } from '@features/finished-goods/types'
import useMeasureElement from '@hooks/use-measure-element'
import useScrollToFn from '@hooks/use-scroll-fn'
import { usePageContext } from '../../../contexts/finished-goods-outbound/page-context'
import TableBody from './order-detail-body'
import TableEmptyState from './order-detail-empty-state'
import TableFooter from './order-detail-footer'
import TableHeader from './order-detail-header'

const VIRTUAL_ROW_HEIGHT = 75 // Default row height for virtualized table

const OrderSizeDetailTable: React.FC = () => {
	const { scannedOrders } = usePageContext('scannedOrders')
	const [columnFilters, setColumnFilters] = useResetState<
		Pick<OrderItem, 'mo_no' | 'color_sn' | 'factory_shoes_style'>
	>({
		mo_no: '',
		color_sn: '',
		factory_shoes_style: ''
	})

	const filteredScannedOrders = useMemo(() => {
		const { mo_no, color_sn, factory_shoes_style } = columnFilters
		const result = Array.isArray(scannedOrders)
			? scannedOrders.filter((item) => {
					if (item)
						return (
							item.mo_no.toLowerCase().includes(mo_no?.trim()?.toLowerCase()) &&
							item.color_sn.toLowerCase().includes(color_sn?.trim()?.toLowerCase()) &&
							item.factory_shoes_style.toLowerCase().includes(factory_shoes_style?.trim()?.toLowerCase())
						)
				})
			: []

		return sortBy(result, ['mo_no'])
	}, [scannedOrders, columnFilters])

	const totalFilteredQty = useMemo(
		() =>
			Array.isArray(filteredScannedOrders) && filteredScannedOrders.every((item) => Array.isArray(item.sizes))
				? formatIntlNumber(
						filteredScannedOrders?.reduce(
							(acc, curr) => acc + curr.sizes.reduce((_acc, _curr) => _acc + _curr.count, 0),
							0
						)
					)
				: 0,
		[filteredScannedOrders]
	)

	const containerRef = useRef<HTMLDivElement>(null)

	const scrollToFn = useScrollToFn(containerRef)
	const estimateSize = useMemoizedFn(() => VIRTUAL_ROW_HEIGHT)
	const measureElement = useMeasureElement()

	const virtualizer = useVirtualizer({
		count: filteredScannedOrders.length,
		overscan: 0,
		getScrollElement: () => containerRef.current,
		useAnimationFrameWithResizeObserver: false,
		estimateSize,
		measureElement,
		scrollToFn
	})

	const handleColumnFilterChange = useMemoizedFn(setColumnFilters)

	return (
		<Div
			className='xxl:top-(--header-height) relative z-20 flex h-[((--outlet-wrapper-height))] bg-background max-w-full flex-1 flex-col justify-between gap-0 divide-y overflow-hidden rounded-lg border @7xl/layout-wrapper:sticky @7xl/layout-wrapper:top-[calc(var(--header-height)+var(--outlet-padding))]'
			style={
				{
					'--table-footer-height': '2rem'
				} as React.CSSProperties
			}>
			<Div
				className='scrollbar-track-accent/20 @container h-[calc(var(--outlet-wrapper-height,100vh)-var(--outlet-padding)-var(--table-footer-height))] w-full max-w-full overflow-scroll rounded-lg'
				ref={containerRef}
				style={
					{
						'--sticky-left-col-width': '130px',
						'--sticky-right-col-width': '90px',
						'--row-action-col-width': '60px'
					} as React.CSSProperties
				}>
				<Table
					className={cn(
						'w-auto table-fixed [&_span]:line-clamp-1',
						'@3xl:[&_tr>:first-child]:sticky @3xl:[&_tr>:first-child]:left-0 @3xl:[&_tr>:first-child]:z-10',
						'@3xl:[&_tr>:nth-child(2)]:sticky @3xl:[&_tr>:nth-child(2)]:left-(--sticky-left-col-width) @3xl:[&_tr>:nth-child(2)]:z-10',
						'@3xl:[&_tr>:nth-child(3)]:sticky @3xl:[&_tr>:nth-child(3)]:left-[calc(2*var(--sticky-left-col-width)+0.5rem)] @3xl:[&_tr>:nth-child(3)]:z-10 @3xl:[&_tr>:nth-child(3)]:shadow-[1px_0px_var(--border)]',
						'@3xl:[&_tr>:nth-last-child(2)]:sticky @3xl:[&_tr>:nth-last-child(2)]:right-(--row-action-col-width) @3xl:[&_tr>:nth-last-child(2)]:z-10',
						'@3xl:[&_tr>:last-child]:sticky @3xl:[&_tr>:last-child]:right-0 @3xl:[&_tr>:last-child]:z-10'
					)}>
					<colgroup>
						<col
							style={{
								minWidth: 'var(--sticky-left-col-width)',
								maxWidth: 'var(--sticky-left-col-width)'
							}}
						/>
						<col
							style={{
								minWidth: 'calc(var(--sticky-left-col-width) + 0.5rem)',
								maxWidth: 'calc(var(--sticky-left-col-width) + 0.5rem)'
							}}
						/>
						<col
							style={{
								minWidth: 'var(--sticky-left-col-width)',
								maxWidth: 'var(--sticky-left-col-width)'
							}}
						/>
						<col
							style={{
								minWidth:
									'calc(100cqw - 3*var(--sticky-left-col-width) - var(--sticky-right-col-width) - var(--row-action-col-width) - 0.5rem)'
							}}
						/>
						<col
							style={{
								maxWidth: 'var(--sticky-right-col-width)',
								minWidth: 'var(--sticky-right-col-width)'
							}}
						/>
						<col
							style={{
								maxWidth: 'var(--row-action-col-width)',
								minWidth: 'var(--row-action-col-width)'
							}}
						/>
					</colgroup>
					<TableHeader onColumnFilterChange={handleColumnFilterChange} />
					{!Array.isArray(filteredScannedOrders) || filteredScannedOrders.length === 0 ? (
						<TableEmptyState />
					) : (
						<TableBody data={filteredScannedOrders} virtualizer={virtualizer} />
					)}
				</Table>
			</Div>
			<TableFooter totalFilteredQty={String(totalFilteredQty)} />
		</Div>
	)
}

export default OrderSizeDetailTable
