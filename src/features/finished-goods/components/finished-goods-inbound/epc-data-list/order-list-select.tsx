import { useDeepCompareEffect, usePrevious } from 'ahooks'
import { Info, ListFilter, LoaderCircle, PackageArrowBendUpLeft, TriangleAlert } from 'lucide-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { FALLBACK_VALUE } from '@common/constants/constants'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@components/ui/hover-card'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue
} from '@components/ui/select'
import { FinishedGoodsEpcStatus } from '@features/finished-goods/constants/enums'
import { usePageContext } from '@features/finished-goods/contexts/finished-goods-inbound/page-context'
import { useGetScanningInboundEpcQuery } from '@features/finished-goods/hooks/use-inbound-request'

const TOO_MANY_ORDER_TOAST = 'TOO_MANY_ORDERS'

const OrderListSelect: React.FC = () => {
	const { t } = useTranslation()
	const { isLoading } = useGetScanningInboundEpcQuery()
	const {
		selectedOrder,
		scannedOrders,
		scanningStatus,
		selectedOrderStatus,
		setCurrentPage,
		setSelectedOrder,
		setSelectedOrderStatus
	} = usePageContext(
		'selectedOrder',
		'selectedOrderStatus',
		'scannedOrders',
		'scanningStatus',
		'setCurrentPage',
		'setSelectedOrder',
		'setSelectedOrderStatus'
	)
	const previousSelectedOrder = usePrevious(selectedOrder)

	// * Ignore too many orders warning
	const isTooManyOrdersDimssiedRef = useRef<boolean>(false)

	// * On too many order found
	useDeepCompareEffect(() => {
		if (!isTooManyOrdersDimssiedRef.current && scannedOrders?.length > 3 && scanningStatus === 'connected')
			toast.warning('Oops !!!', {
				id: TOO_MANY_ORDER_TOAST,
				description: t('ns_inoutbound:notification.too_many_mono'),
				icon: <TriangleAlert className='stroke-destructive' />,
				action: {
					label: t('ns_common:actions.dismiss'),
					type: 'button',
					onClick: () => {
						toast.dismiss(TOO_MANY_ORDER_TOAST)
						isTooManyOrdersDimssiedRef.current = true
					}
				}
			})
		else toast.dismiss(TOO_MANY_ORDER_TOAST)
	}, [scannedOrders, isTooManyOrdersDimssiedRef, scanningStatus])

	const handleChangeOrder = (
		value: `${string}/${FinishedGoodsEpcStatus | Literal<typeof FALLBACK_VALUE>}` | 'all'
	) => {
		if (value === 'all') {
			setSelectedOrder('all')
			setSelectedOrderStatus(null)
			return
		}
		const [order, status] = value.split('/')
		setSelectedOrder(order)
		setSelectedOrderStatus(status === FALLBACK_VALUE ? null : (status as FinishedGoodsEpcStatus))
		setCurrentPage(null)
	}

	const eligibleStockInOrders = scannedOrders.filter((item) => item.previous_status !== 'instock')
	const ineligibleStockInOrders = scannedOrders.filter((item) => item.previous_status === 'instock')

	return (
		<Div className='w-full sm:basis-full'>
			<Select
				value={selectedOrder !== 'all' ? `${selectedOrder}/${selectedOrderStatus ?? FALLBACK_VALUE}` : 'all'}
				onValueChange={handleChangeOrder}>
				<HoverCard closeDelay={50} openDelay={50}>
					<HoverCardTrigger asChild>
						<SelectTrigger className='flex w-full justify-start gap-x-2 border-0 bg-inherit shadow-none'>
							{selectedOrder !== previousSelectedOrder && isLoading ? (
								<LoaderCircle className='animate-[spin_1.75s_linear_infinite]' />
							) : (
								<ListFilter />
							)}
							<SelectValue placeholder={!selectedOrder && 'Select'} />
						</SelectTrigger>
					</HoverCardTrigger>
					<HoverCardContent
						align='start'
						className='inline-grid auto-cols-auto grid-flow-col gap-x-2 *:text-pretty'
						side='right'
						sideOffset={10}>
						<Info className='stroke-active my-0.5' size={18} />
						<Typography className='text-pretty' variant='small'>
							{t('ns_inoutbound:description.select_order')}
						</Typography>
					</HoverCardContent>
				</HoverCard>
				<SelectContent align='center' className='w-[calc(var(--radix-select-trigger-width)-0.5rem)]'>
					<SelectItem value='all'>{t('ns_common:others.all')}</SelectItem>
					{scannedOrders.length > 0 && <SelectSeparator />}
					{eligibleStockInOrders.length > 0 && (
						<SelectGroup>
							<SelectLabel> {t('ns_inoutbound:action_types.stock_in')}</SelectLabel>
							{eligibleStockInOrders.map((item) => {
								const cmdQuantity = item.sizes.reduce((acc, curr) => {
									return acc + curr.count
								}, 0)

								const manufacturingOrder = item.mo_no
								const previousStatus = item.previous_status ?? FALLBACK_VALUE

								return (
									<SelectItem
										className='aria-invalid:text-destructive aria-invalid:hover:bg-destructive/10 dark:aria-invalid:hover:bg-destructive/20'
										key={item.mo_no}
										value={`${manufacturingOrder}/${previousStatus}`}
										onClick={() => setSelectedOrderStatus(item.previous_status)}>
										<span className='flex items-center gap-x-2 '>
											{item.mo_no} {`(${cmdQuantity} pairs)`}
										</span>
									</SelectItem>
								)
							})}
						</SelectGroup>
					)}
					{ineligibleStockInOrders.length > 0 && (
						<SelectGroup>
							<SelectLabel>
								{t('ns_inoutbound:inoutbound_actions.restock')}/{t('ns_inoutbound:inoutbound_actions.recall')}
							</SelectLabel>
							{scannedOrders
								.filter((item) => item.previous_status === FinishedGoodsEpcStatus.IN_STOCK)
								.map((item) => {
									const cmdQuantity = item.sizes.reduce((acc, curr) => {
										return acc + curr.count
									}, 0)

									return (
										<SelectItem
											aria-invalid
											className='aria-invalid:text-destructive aria-invalid:hover:bg-destructive/10 dark:aria-invalid:hover:bg-destructive/20'
											key={item.mo_no}
											value={item.mo_no + '/' + item.previous_status}>
											<span className='flex items-center gap-x-2 '>
												{item.mo_no} {`(${cmdQuantity} pairs)`} <PackageArrowBendUpLeft />
											</span>
										</SelectItem>
									)
								})}
						</SelectGroup>
					)}
				</SelectContent>
			</Select>
		</Div>
	)
}

export default OrderListSelect
