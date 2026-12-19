'use no memo'

import type { CheckedState } from '@radix-ui/react-checkbox'
import { useVirtualizer } from '@tanstack/react-virtual'
import { Loader, LoaderCircle, PackageOpen, Plus, RefreshCcw } from 'lucide-react'
import React, { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { VirtualPlaceholderRow } from '@components/addons/tanstack-table/components/table-row'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { Typography } from '@components/customs/typography'
import { Button } from '@components/ui/button'
import { Checkbox } from '@components/ui/checkbox'
import { Skeleton } from '@components/ui/skeleton'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@components/ui/table'
import useScrollToFn from '@hooks/use-scroll-fn'
import useVirtualScrollPadding from '@hooks/use-virtual-scroll-padding'
import { ScanCapability, ScannedStatus, StockFlow } from '../../constants/enums'
import { useDataRestorationContext } from '../../contexts/data-restoration-context'
import { useGetDeletedEpcQuery, useGetDeletedEpcSpecsQuery } from '../../hooks/use-deleted-epc-request'
import type { SearchFormValues } from '../../hooks/use-persistent-filter-state'
import { usePersistentFilterState } from '../../hooks/use-persistent-filter-state'
import { GhostButton } from '../styled'
import { DataRestorationRow, MemoizedDataRestorationRow } from './data-restoration-row'
import DebouncedLimitInput from './debounced-limit-input'

type DataRestorationTableProps = { dataType: StockFlow }

const VIRTUAL_ITEM_SIZE: number = 40
const PRERENDERED_ITEMS: number = 5

const DataRestorationTable: React.FC<DataRestorationTableProps> = ({ dataType }) => {
	const { t } = useTranslation()
	const { selectedItems, addAllItemsToSet, removeAllItemsFromSet } = useDataRestorationContext(
		'selectedItems',
		'addAllItemsToSet',
		'removeAllItemsFromSet'
	)
	const [persistentFormValues] = usePersistentFilterState(dataType)
	const { refetch: refetchArchivedEpcFeature } = useGetDeletedEpcSpecsQuery()
	const {
		data,
		isFetching,
		isLoading,
		isFetchingNextPage,
		hasNextPage,
		refetch: refetchArchivedEpc,
		fetchNextPage
	} = useGetDeletedEpcQuery(dataType, {
		...persistentFormValues,
		...(dataType === StockFlow.INBOUND && {
			scannable: persistentFormValues.scannable === ScanCapability.SCANNABLE
		}),
		...(dataType === StockFlow.OUTBOUND && {
			scanned: persistentFormValues.scanned === ScannedStatus.SCANNED
		})
	} as SearchFormValues & {
		limit: number
		scanned?: boolean | null
		scannable?: boolean | null
	})

	const datalist = useMemo(() => (Array.isArray(data) ? data : []), [data])

	useEffect(() => {
		addAllItemsToSet(datalist.filter((item) => selectedItems.some((selected) => selected.epc === item.epc)))
	}, [datalist])

	const [scrollElement, setScrollElement] = useState<HTMLDivElement>(null!)
	const refCallback = useCallback((node: HTMLDivElement) => {
		if (node) setScrollElement(node)
	}, [])
	const getScrollElement = useCallback(() => scrollElement, [scrollElement])
	const scrollToFn = useScrollToFn({ current: scrollElement })
	const estimateSize = useCallback(() => VIRTUAL_ITEM_SIZE, [])

	const virtualizer = useVirtualizer({
		count: datalist.length,
		overscan: PRERENDERED_ITEMS,
		scrollToFn,
		getScrollElement,
		estimateSize
	})

	const { before, after } = useVirtualScrollPadding(virtualizer)

	const virtualItems = virtualizer.getVirtualItems()

	const handleFetchNextPage = () => {
		const [lastItem] = [...virtualItems].reverse()
		if (!lastItem) return
		if (lastItem.index >= datalist.length - 1 && hasNextPage && !isFetchingNextPage) fetchNextPage()
	}

	const handleRefetch = () => {
		refetchArchivedEpcFeature()
		refetchArchivedEpc()
	}

	const isSomeItemsSelected = selectedItems.length > 0 && selectedItems.length < datalist.length
	const isAllItemsSelected = selectedItems.length > 0 && selectedItems.length === datalist.length

	return (
		<Div
			className='scrollbar-track-accent/10 flex-1 space-y-1 overflow-y-auto'
			ref={refCallback}
			style={{
				container: 'table / size'
			}}>
			<Table
				className='table-auto border-separate border-spacing-0 [&_td]:border-x-0 [&_th]:border-x-0'
				style={
					{
						'--row-selection-width': '4rem',
						'--second-col-width': '15rem',
						'--header-height': '3rem',
						'--footer-height': '3rem'
					} as React.CSSProperties
				}>
				<TableHeader className='[&_th]:bg-table-head [&_th]:text-table-head-foreground sticky top-0 z-10 border-b [&_th]:h-(--header-height)'>
					<TableRow>
						<TableHead style={{ width: 'var(--row-selection-width)' }}>
							<Checkbox
								checked={(isAllItemsSelected || (isSomeItemsSelected && 'indeterminate')) as CheckedState}
								role='checkbox'
								onCheckedChange={(checked) => {
									if (checked) addAllItemsToSet(datalist)
									else removeAllItemsFromSet()
								}}
							/>
						</TableHead>
						<TableHead align='left' style={{ width: 'var(--second-col-width)' }}>
							EPC
						</TableHead>
						<TableHead align='center'>{t('ns_common:common_fields.status')}</TableHead>
						<TableHead align='center' className='align-middle'>
							<Tooltip message={t('ns_common:actions.reload')} triggerProps={{ asChild: true }}>
								<GhostButton onClick={() => handleRefetch()}>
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
								{Array.from({ length: 4 }, (_, j) => (
									<TableCell className='h-9' key={`${i}.${j}`}>
										<Skeleton variant='shimmer' />
									</TableCell>
								))}
							</TableRow>
						))
					) : !Array.isArray(datalist) || datalist?.length === 0 ? (
						<TableRow>
							<TableCell
								className='h-[calc(100cqh-var(--header-height)-var(--footer-height)-2*var(--border-width,1px))]'
								colSpan={4}>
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
								const item = datalist[virtualItem.index]
								return virtualizer.isScrolling ? (
									<MemoizedDataRestorationRow
										data={item}
										dataType={dataType}
										key={item.epc}
										size={virtualItem.size}
									/>
								) : (
									<DataRestorationRow data={item} dataType={dataType} key={item.epc} size={virtualItem.size} />
								)
							})}
							{hasNextPage && (
								<TableRow>
									<TableCell align='center' className='text-muted-foreground h-10' colSpan={4}>
										{isFetchingNextPage ? (
											<LoaderCircle className='animate-spin' />
										) : (
											<Button
												disabled={isFetching}
												size='lg'
												variant='link'
												onClick={() => handleFetchNextPage()}>
												<Plus />
												{t('ns_common:actions.load_more')}
											</Button>
										)}
									</TableCell>
								</TableRow>
							)}
							{after > 0 && <VirtualPlaceholderRow colSpan={4} style={{ height: after }} />}
						</Fragment>
					)}
				</TableBody>
				<TableFooter>
					<TableRow className='[&_td]:bg-table-head sticky bottom-0 z-10 [&_td]:h-(--footer-height) [&_td]:border-x-0 [&_td]:border-t'>
						<TableCell colSpan={2}>
							<DebouncedLimitInput dataType={dataType} />
						</TableCell>
						<TableCell align='right' colSpan={2}>
							{t('ns_common:table.selected_rows', {
								selectedRows: `${selectedItems?.length}/${datalist?.length ?? 0}`,
								defaultValue: null
							})}
						</TableCell>
					</TableRow>
				</TableFooter>
			</Table>
		</Div>
	)
}

export default DataRestorationTable
