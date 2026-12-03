'use no memo'

import type { EventSourceMessage } from '@microsoft/fetch-event-source'
import { EventStreamContentType, fetchEventSource } from '@microsoft/fetch-event-source'
import { useVirtualizer } from '@tanstack/react-virtual'
import {
	useAsyncEffect,
	useDeepCompareEffect,
	usePrevious,
	useSessionStorageState,
	useUnmount,
	useUpdateEffect
} from 'ahooks'
import { HttpStatusCode } from 'axios'
import { uniqBy } from 'lodash-es'
import {
	ChevronsDown,
	ChevronsUp,
	Inbox,
	LoaderCircle,
	PackageArrowBendUpLeft,
	Plus,
	TriangleAlert,
	X
} from 'lucide-react'
import type { RefObject } from 'react'
import { Fragment, useCallback, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import isEqual from 'react-fast-compare'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import type { FactoryCode } from '@common/constants/enums'
import { RequestHeaders, RequestMethod } from '@common/constants/enums'
import { FatalError, RetriableError } from '@common/errors'
import { cn } from '@common/utils/cn'
import env from '@common/utils/env'
import { Json } from '@common/utils/json'
import { Alert, AlertClose, AlertContent, AlertDescription, AlertTitle } from '@components/customs/alert'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { Typography } from '@components/customs/typography'
import { Button } from '@components/ui/button'
import { AppConfigs } from '@configs/app.config'
import { AuthService } from '@features/auth/services/auth.service'
import { DEFAULT_PROPS, usePageContext } from '@features/finished-goods/contexts/finished-goods-inbound/page-context'
import { useGetScanningInboundEpcQuery } from '@features/finished-goods/hooks/use-inbound-request'
import type { IElectronicProductCode } from '@features/finished-goods/types'
import { type RFIDStreamEventData } from '@features/finished-goods/types'
import useMediaQuery from '@hooks/use-media-query'
import useScrollToFn from '@hooks/use-scroll-fn'

const VIRTUAL_ITEM_SIZE = 40
const PRERENDERED_ITEMS = 5
const DEFAULT_NEXT_CURSOR = 2
const SSE_TOAST_ID = 'FETCH_SSE'

const EpcDataList: React.FC<{ listBoxFooterRef: RefObject<Nullish<HTMLDivElement>> }> = ({ listBoxFooterRef }) => {
	const { t } = useTranslation()
	const isLargeScreen = useMediaQuery('(min-width: 920px)')
	const [isExpanded, setIsExpanded] = useSessionStorageState<boolean>('rfid:inbound:epc_list_expanded', {
		defaultValue: true,
		listenStorageChange: true
	})
	const retryCountRef = useRef<number>(0)

	const {
		currentPage,
		selectedDevice,
		selectedOrder,
		selectedOrderStatus,
		scannedEpc,
		scanningStatus,
		setCurrentPage,
		setScanningStatus,
		setScannedEpc,
		setScannedOrders,
		setSelectedOrder,
		reset
	} = usePageContext(
		'currentPage',
		'selectedDevice',
		'selectedOrder',
		'selectedOrderStatus',
		'scannedEpc',
		'scanningStatus',
		'setCurrentPage',
		'setScanningStatus',
		'setScannedEpc',
		'setScannedOrders',
		'setSelectedOrder',
		'reset'
	)

	// * Abort controller to control fetch event source
	const abortControllerRef = useRef<AbortController | null>(null)

	// * Alert for invalid EPCs
	const [hasInvalidEpcAlert, setHasInvalidEpcAlert] = useState<boolean>(false)

	// * Incomming EPCs data from server-sent event
	const [incommingEpc, setIncommingEpc] = useState<Pagination<IElectronicProductCode>>(scannedEpc)

	// * Previous scanned EPCs
	const previousEpc = usePrevious(incommingEpc)

	// * Virtual list refs
	const containerRef = useRef<HTMLDivElement>(null)

	const isInvalidEpcDismissedRef = useRef<boolean>(false)

	// * Manual fetch EPC
	const { data: retrievedEpcData, refetch: manualFetchEpc, isFetching } = useGetScanningInboundEpcQuery()

	// * Fetch server-sent event
	const fetchServerEvent = async () => {
		if (
			retryCountRef.current > 3 ||
			!selectedDevice ||
			(abortControllerRef.current && !abortControllerRef.current.signal.aborted)
		)
			return
		const controller = new AbortController()
		abortControllerRef.current = controller
		toast.loading(t('ns_common:notification.establish_connection'), { id: SSE_TOAST_ID })
		try {
			await fetchEventSource(AppConfigs.BASE_API_URL + `/rfid/inbound/sse`, {
				method: RequestMethod.GET,
				credentials: 'include',
				headers: {
					[RequestHeaders.FACTORY_CODE]: env<FactoryCode>('VITE_APP_TENANT'),
					[RequestHeaders.RFID_READER_ID]: selectedDevice
				},
				signal: controller.signal,
				openWhenHidden: true,
				async onopen(response) {
					if (response.ok && response.headers.get('content-type') === EventStreamContentType) {
						if (scanningStatus === 'connecting') {
							setScanningStatus('connected')
							toast.success(t('ns_common:status.connected'), { id: SSE_TOAST_ID })
						}
						retryCountRef.current = 0
						return
					} else if (response.status === HttpStatusCode.Unauthorized) {
						await AuthService.refreshToken(controller.signal).catch((error) => {
							setScanningStatus(DEFAULT_PROPS.scanningStatus)
							throw new FatalError(error)
						})
						throw new RetriableError('JWT expired, retrying connection with new token...	')
					} else if (
						response.status >= HttpStatusCode.BadRequest &&
						response.status !== HttpStatusCode.Unauthorized
					) {
						throw new FatalError() // client-side errors are usually non-retriable:
					} else {
						throw new RetriableError()
					}
				},
				onmessage(event: EventSourceMessage) {
					try {
						if (!event.data || !Json.isValid(event.data)) return
						const data = JSON.parse(event.data) as RFIDStreamEventData
						setIncommingEpc(data?.epcs)
						setScannedOrders(data?.orders)
						setHasInvalidEpcAlert(Boolean(data?.has_invalid) && !isInvalidEpcDismissedRef.current)
					} catch {
						throw new FatalError()
					}
				},
				onclose() {
					setScanningStatus('disconnected')
				},
				onerror(error: Error) {
					// * Depend on error type, retry or not
					const isRetriable = error instanceof RetriableError
					if (!isRetriable) {
						setScanningStatus('disconnected')
						if (!controller.signal.aborted) controller.abort()
						toast.error(t('ns_common:notification.error'), { id: SSE_TOAST_ID })
						throw error //! error is fatal, rethrow the error inside the callback to stop the entire
					}

					// * Stop retrying after 3 attempts
					retryCountRef.current += 1
					if (retryCountRef.current > 3) {
						setScanningStatus('disconnected')
						toast.error(t('ns_common:notification.error'), { id: SSE_TOAST_ID })
						throw error
					}

					// * Retry on other errors
					setScanningStatus('connecting')
				}
			})
		} catch {
			if (abortControllerRef.current === controller) {
				toast(t('ns_common:notification.error'), { id: SSE_TOAST_ID })
				setScanningStatus('disconnected')
			}
		} finally {
			if (abortControllerRef.current === controller) {
				abortControllerRef.current = null
				if (scanningStatus !== 'disconnected') toast.info(t('ns_common:status.disconnected'), { id: SSE_TOAST_ID })
			}
		}
	}

	// * Triggered when scanning status changes
	useUpdateEffect(() => {
		const cancelFetchSSE = () => abortControllerRef.current?.abort()

		switch (scanningStatus) {
			case undefined: {
				cancelFetchSSE() // Cancel fetch event source
				setHasInvalidEpcAlert(false) // Hide invalid EPC alert
				isInvalidEpcDismissedRef.current = false // Reset invalid EPC alert dismiss flag
				setIncommingEpc(DEFAULT_PROPS.scannedEpc) // Reset scanned EPC data
				reset()
				break
			}
			case 'disconnected': {
				cancelFetchSSE()
				break
			}
			case 'connecting': {
				fetchServerEvent()
				break
			}
			default: {
				const timeout = setTimeout(() => toast.dismiss(SSE_TOAST_ID), AppConfigs.TOAST_DURATION)
				return () => {
					clearTimeout(timeout)
				}
			}
		}
	}, [scanningStatus])

	useUpdateEffect(() => {
		setScanningStatus(DEFAULT_PROPS.scanningStatus)
	}, [])

	// * Triggered when incomming message comes
	useDeepCompareEffect(() => {
		if (isEqual(previousEpc, incommingEpc)) {
			const previousData = scannedEpc?.data ?? []
			const newData = incommingEpc?.data ?? []
			setScannedEpc({
				...scannedEpc,
				...incommingEpc,
				data: uniqBy([...previousData, ...newData], 'epc')
			})
		} else {
			setSelectedOrder(DEFAULT_PROPS.selectedOrder)
			setScannedEpc(incommingEpc)
		}
	}, [incommingEpc, previousEpc])

	// * On current page changes with value greater than default (1 or null)
	useAsyncEffect(async () => {
		if (!scanningStatus || currentPage === DEFAULT_PROPS.currentPage || currentPage === null) return
		try {
			const { data: metadata } = await manualFetchEpc()
			const previousPageData = scannedEpc?.data ?? []
			const nextPageData = metadata?.data ?? []
			setScannedEpc({
				...metadata,
				data: uniqBy([...previousPageData, ...nextPageData], 'epc')
			} as Pagination<IElectronicProductCode>)
		} catch {
			throw new RetriableError()
		}
	}, [currentPage])

	// * On selected order changes
	useAsyncEffect(async () => {
		if (!scanningStatus) return
		try {
			const { data: metadata } = await manualFetchEpc()
			const previousFilteredEpc = scannedEpc?.data.filter(
				(e) => e.mo_no === selectedOrder && e.previous_status === selectedOrderStatus
			)
			const nextFilteredEpc = metadata?.data ?? []
			setScannedEpc({
				...metadata,
				data: uniqBy([...previousFilteredEpc, ...nextFilteredEpc], 'epc')
			} as Pagination<IElectronicProductCode>)
		} catch {
			throw new RetriableError()
		}
	}, [selectedOrder, selectedOrderStatus])

	useUpdateEffect(() => {
		if (retrievedEpcData)
			setScannedEpc({ ...retrievedEpcData, data: uniqBy([...scannedEpc.data, ...retrievedEpcData.data], 'epc') })
	}, [retrievedEpcData])

	useLayoutEffect(() => {
		if (isLargeScreen) setIsExpanded(true)
	}, [isLargeScreen])

	useUnmount(() => {
		setScanningStatus('disconnected')
		abortControllerRef.current?.abort()
	})

	const scrollToFn = useScrollToFn(containerRef)
	const estimateSize = useCallback(() => VIRTUAL_ITEM_SIZE, [])
	const getScrollElement = useCallback(() => containerRef.current, [])

	// * Intitialize virtual list to render scanned EPC data
	const virtualizer = useVirtualizer({
		count: scannedEpc.data.length,
		overscan: PRERENDERED_ITEMS,
		indexAttribute: 'data-index',
		getScrollElement,
		scrollToFn,
		estimateSize
	})

	return (
		<Fragment>
			{createPortal(
				<Alert data-state={hasInvalidEpcAlert ? 'open' : 'closed'}>
					<TriangleAlert className='stroke-destructive-foreground' size={36} />
					<AlertContent>
						<AlertTitle>{t('ns_common:titles.caution')}</AlertTitle>
						<AlertDescription>{t('ns_inoutbound:notification.invalid_epc_deteted')}</AlertDescription>
					</AlertContent>
					<Tooltip
						contentProps={{ side: 'left' }}
						message={t('ns_common:actions.dismiss')}
						triggerProps={{ asChild: true }}>
						<AlertClose
							onClick={() => {
								isInvalidEpcDismissedRef.current = true
								setHasInvalidEpcAlert(false)
							}}>
							<X />
						</AlertClose>
					</Tooltip>
				</Alert>,
				document.body
			)}
			{Array.isArray(scannedEpc.data) && scannedEpc.totalDocs > 0 ? (
				<Div
					aria-expanded={isExpanded}
					ref={containerRef}
					className={cn(
						'scroll-fade-y group/scrollable divide-border bg-background z-10 flex h-0 w-full flex-col items-stretch justify-start divide-y overflow-y-auto contain-size',
						'transition-height aria-expanded:h-72 aria-expanded:p-2 @[920px]/page-container:aria-expanded:h-[calc(var(--outlet-wrapper-height)-var(--list-header-height)-var(--list-footer-height)-var(--outlet-padding))]',
						'group-has-[#toggle-fullscreen[data-state=checked]]:aria-expanded:h-[calc(100dvh-var(--list-header-height)-var(--list-footer-height)-4*var(--outlet-padding)-4px)]'
					)}>
					<Div
						className='group-aria-expanded/scrollable:animate-in group-aria-expanded/scrollable:fade-in-0 group-aria-[expanded=false]/scrollable:animate-out group-aria-[expanded=false]/scrollable:fade-out-0 relative w-full duration-200 ease-in'
						style={{ height: virtualizer.getTotalSize() }}>
						{virtualizer.getVirtualItems().map((virtualItem) => {
							const item = scannedEpc.data[virtualItem.index]
							return (
								<Div
									aria-invalid={item.previous_status === 'instock'}
									className='aria-invalid:text-destructive  hover:bg-secondary absolute top-0 right-auto left-auto flex h-10 w-full justify-between border-b px-4 py-2 whitespace-nowrap uppercase transition-all duration-75 last:border-none'
									key={virtualItem.index}
									style={{
										height: virtualItem.size,
										transform: `translateY(${virtualItem.start}px)`
									}}>
									<Tooltip
										contentProps={{ ['aria-invalid']: true }}
										disabled={item.previous_status !== 'instock'}
										message={t('ns_inoutbound:notification.epc_cannot_be_restocked')}>
										<Typography className='font-medium inline-flex items-center gap-x-2' variant='small'>
											{item.epc}
											{item.previous_status === 'instock' && (
												<PackageArrowBendUpLeft className='stroke-destructive' size={18} />
											)}
										</Typography>
									</Tooltip>
									<Typography className='capitalize font-medium' variant='small'>
										{item.mo_no}
									</Typography>
								</Div>
							)
						})}
						{scannedEpc.hasNextPage && (
							<Button
								className='w-full'
								disabled={isFetching}
								variant='link'
								style={{
									position: 'absolute',
									top: 0,
									bottom: 0,
									transform: `translateY(${virtualizer.getTotalSize()}px)`
								}}
								onClick={() => {
									if (!currentPage) setCurrentPage(DEFAULT_NEXT_CURSOR)
									else setCurrentPage(currentPage + 1)
								}}>
								{isFetching ? (
									<LoaderCircle className='animate-spin' />
								) : (
									<Fragment>
										<Plus />
										{t('ns_common:actions.load_more')}
									</Fragment>
								)}
							</Button>
						)}
					</Div>
				</Div>
			) : (
				<Div
					aria-expanded={isExpanded}
					className='transition-height grid h-0 place-items-center overflow-clip duration-200 group-has-[#toggle-fullscreen[data-state=checked]]:h-[calc(100dvh-var(--list-header-height)-var(--list-footer-height)-4*var(--outlet-padding)-4px)] aria-expanded:h-64 @[920px]/page-container:aria-expanded:h-[calc(var(--outlet-wrapper-height)-var(--list-header-height)-var(--list-footer-height)-var(--outlet-padding))]'>
					<Div className='inline-flex items-center gap-x-4'>
						<Inbox size={32} stroke='var(--muted-foreground)' strokeWidth={1} />
						<Typography color='muted'> {t('ns_common:table.no_data')}</Typography>
					</Div>
				</Div>
			)}
			{listBoxFooterRef?.current &&
				createPortal(
					<Button
						aria-expanded={isExpanded}
						className='order-2 @[920px]/page-container:hidden'
						size='lg'
						variant='ghost'
						onClick={() => setIsExpanded(!isExpanded)}>
						{isExpanded ? <ChevronsUp /> : <ChevronsDown />}{' '}
						{isExpanded ? t('ns_common:actions.fold') : t('ns_common:actions.unfold')}
					</Button>,
					listBoxFooterRef.current
				)}
		</Fragment>
	)
}

export default EpcDataList
