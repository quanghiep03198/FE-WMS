'use no memo'

import { useVirtualizer } from '@tanstack/react-virtual'
import { pick, uniqBy } from 'lodash-es'
import { Loader, PackageOpen, RefreshCcw, Search } from 'lucide-react'
import React, { Fragment, useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { VirtualPlaceholderRow } from '@components/addons/tanstack-table/components/table-row'
import AutoComplete from '@components/customs/auto-complete'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { Typography } from '@components/customs/typography'
import { Skeleton } from '@components/ui/skeleton'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@components/ui/table'
import { useGetCurrentStockTransactionQuery } from '@features/finished-goods/hooks/use-stock-transaction-request'
import useScrollToFn from '@hooks/use-scroll-fn'
import useVirtualScrollPadding from '@hooks/use-virtual-scroll-padding'
import { StockFlow } from '../../constants/enums'
import { GhostButton } from '../styled'
import { MemoizedStockTransactionRow, StockTransactionRow } from './stock-transaction-row'

type StockTransactionHistoryTableProps = { stockFlow: StockFlow }

const VIRTUAL_ITEM_SIZE: number = 40
const PRERENDERED_ITEMS: number = 5

const ORDER_FIELD_MAP: Map<StockFlow, 'mo_no' | 'po'> = new Map([
	[StockFlow.INBOUND, 'mo_no'],
	[StockFlow.OUTBOUND, 'po']
])

const COLUMN_COUNT_MAP: Map<StockFlow, number> = new Map([
	[StockFlow.INBOUND, 8],
	[StockFlow.OUTBOUND, 6]
])

const StockTransactionHistoryTable: React.FC<StockTransactionHistoryTableProps> = ({ stockFlow }) => {
	const { t } = useTranslation()

	const { data, isLoading, isFetching, refetch } = useGetCurrentStockTransactionQuery(stockFlow)

	const [search, setSearch] = useState<string>('')

	const filteredData = useMemo(() => {
		return Array.isArray(data)
			? data.filter((item) =>
					Object.hasOwn(item, 'mo_no')
						? item.mo_no.toLocaleLowerCase().includes(search.toLowerCase())
						: Object.hasOwn(item, 'po')
							? item?.po?.toLocaleLowerCase()?.includes(search.toLowerCase())
							: false
				)
			: []
	}, [data, search])

	const [scrollElement, setScrollElement] = useState<HTMLDivElement>()
	const refCallback = useCallback((node: HTMLDivElement) => {
		if (node) setScrollElement(node)
	}, [])
	const getScrollElement = useCallback(() => scrollElement, [scrollElement])
	const scrollToFn = useScrollToFn({ current: scrollElement! })
	const estimateSize = useCallback(() => VIRTUAL_ITEM_SIZE, [])

	const virtualizer = useVirtualizer({
		count: filteredData.length,
		overscan: PRERENDERED_ITEMS,
		scrollToFn,
		getScrollElement,
		estimateSize
	})

	const { before, after } = useVirtualScrollPadding(virtualizer)

	const virtualItems = virtualizer.getVirtualItems()

	const orderField = ORDER_FIELD_MAP.get(stockFlow)

	const autoCompleteDatalist = useMemo(() => {
		return Array.isArray(data) ? uniqBy(data, orderField!).map((item) => pick(item, orderField!)) : []
	}, [data, stockFlow])

	return (
		<Div className='flex h-full flex-col gap-6'>
			<Div className='relative overflow-clip rounded-md border'>
				<Search className='absolute top-1/2 left-3 z-10 -translate-y-1/2' />
				<AutoComplete
					className='border-none! pl-10'
					datalist={autoCompleteDatalist}
					labelField={orderField!}
					placeholder={t('ns_common:actions.search') + '...'}
					shouldFilter={true}
					value={search}
					valueField={orderField!}
					onInput={(value) => setSearch(value)}
				/>
			</Div>
			<Div
				className='scrollbar-track-accent/10 flex-1 space-y-1 overflow-y-auto scrollbar-thin'
				ref={refCallback}
				style={{
					container: 'table / size'
				}}>
				<Table
					className='w-auto table-auto border-separate border-spacing-0 [&_td]:border-x-0 [&_th]:border-x-0'
					style={
						{
							'--header-height': '3rem',
							'--footer-height': '3rem'
						} as React.CSSProperties
					}>
					<TableHeader className='[&_th]:bg-table-head [&_th]:text-table-head-foreground sticky top-0 z-10 border-b [&_th]:h-(--header-height)'>
						<TableRow className='[&_th]:whitespace-nowrap'>
							<TableHead align='left'>ID</TableHead>
							<TableHead align='left' title={t(`ns_erp:fields.${orderField}`)}>
								{t(`ns_erp:fields.${orderField}`)}
							</TableHead>
							{stockFlow === StockFlow.INBOUND && (
								<Fragment>
									<TableHead align='left'>{t('ns_erp:fields.assembly_line')}</TableHead>
									<TableHead align='left'>{t('ns_inoutbound:labels.storage_location')}</TableHead>
								</Fragment>
							)}
							<TableHead align='left'>{t('ns_common:common_fields.quantity')}</TableHead>
							<TableHead align='left'>{t('ns_common:common_fields.created_time')}</TableHead>
							<TableHead align='left'>{t('ns_common:common_fields.actions')}</TableHead>
							<TableHead align='right'>
								<Tooltip message={t('ns_common:actions.reload')} triggerProps={{ asChild: true }}>
									<GhostButton onClick={() => refetch()}>
										{isFetching ? (
											<Loader className={cn('h-full', isFetching && 'animate-spin')} />
										) : (
											<RefreshCcw className={cn('h-full', isFetching && 'animate-spin')} />
										)}
									</GhostButton>
								</Tooltip>
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody aria-busy={isFetching} className='group/body'>
						{isLoading ? (
							Array.from({ length: 10 }, (_, i) => (
								<TableRow key={i.toString()}>
									{Array.from({ length: COLUMN_COUNT_MAP.get(stockFlow)! }, (_, j) => (
										<TableCell className='h-9' key={`${i}.${j}`}>
											<Skeleton variant='shimmer' />
										</TableCell>
									))}
								</TableRow>
							))
						) : !Array.isArray(filteredData) || filteredData?.length === 0 ? (
							<TableRow>
								<TableCell
									className='h-[calc(100cqh-var(--header-height)-var(--footer-height)-2*var(--border-width,1px))]'
									colSpan={6}>
									<Div className='flex h-full items-center justify-center gap-x-3'>
										<PackageOpen size={36} stroke='var(--muted-foreground)' strokeWidth={1} />
										<Typography className='font-medium' color='muted' variant='small'>
											{t('ns_common:table.no_data')}
										</Typography>
									</Div>
								</TableCell>
							</TableRow>
						) : (
							<Fragment>
								{before > 0 && <VirtualPlaceholderRow colSpan={4} style={{ height: before }} />}
								{virtualItems.map((virtualItem) => {
									const item = data![virtualItem.index]
									return virtualizer.isScrolling ? (
										<MemoizedStockTransactionRow
											data={item}
											key={item.id}
											size={virtualItem.size}
											stockFlow={stockFlow}
										/>
									) : (
										<StockTransactionRow
											data={item}
											key={item.id}
											size={virtualItem.size}
											stockFlow={stockFlow}
										/>
									)
								})}

								{after > 0 && <VirtualPlaceholderRow colSpan={4} style={{ height: after }} />}
							</Fragment>
						)}
					</TableBody>
					<TableFooter>
						<TableRow className='[&_td]:bg-table-head sticky bottom-0 z-10 [&_td]:h-(--footer-height) [&_td]:border-x-0 [&_td]:border-t'>
							<TableCell align='left' colSpan={stockFlow === StockFlow.INBOUND ? 8 : 6}>
								{t('ns_common:table.total_rows', { totalRows: filteredData?.length ?? 0, defaultValue: null })}
							</TableCell>
						</TableRow>
					</TableFooter>
				</Table>
			</Div>
		</Div>
	)
}

export default StockTransactionHistoryTable
