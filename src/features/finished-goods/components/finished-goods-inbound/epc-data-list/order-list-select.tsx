import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@components/ui/hover-card'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select'
import { usePageContext } from '@features/finished-goods/contexts/finished-goods-inbound/page-context'
import { useGetScanningInboundEpcQuery } from '@features/finished-goods/hooks/use-inbound-request'
import { useDeepCompareEffect, usePrevious } from 'ahooks'
import { Info, ListFilter, LoaderCircle, PackageArrowBendUpLeft, TriangleAlert } from 'lucide-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

const TOO_MANY_ORDER_TOAST = 'TOO_MANY_ORDERS'

const OrderListSelect: React.FC = () => {
	const { t } = useTranslation()
	const { isLoading } = useGetScanningInboundEpcQuery()
	const { selectedOrder, scannedOrders, scanningStatus, setCurrentPage, setSelectedOrder } = usePageContext(
		'selectedOrder',
		'scannedOrders',
		'scanningStatus',
		'setCurrentPage',
		'setSelectedOrder'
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

	const handleChangeOrder = (value: string) => {
		setSelectedOrder(value)
		setCurrentPage(null)
	}

	return (
		<Div className='w-full sm:basis-full'>
			<Select value={selectedOrder} onValueChange={handleChangeOrder}>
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
				<SelectContent>
					<SelectGroup>
						<SelectItem value='all'>All</SelectItem>
						{scannedOrders.map((item) => {
							const cmdQuantity = item.sizes.reduce((acc, curr) => {
								return acc + curr.count
							}, 0)
							const shouldRecall = item.previous_status === 'instock'

							return (
								<SelectItem
									aria-invalid={shouldRecall}
									className='aria-invalid:text-destructive aria-invalid:hover:bg-destructive/10 dark:aria-invalid:hover:bg-destructive/20'
									key={item.mo_no}
									value={item.mo_no}>
									<span className='flex items-center gap-x-2 '>
										{item.mo_no} {`(${cmdQuantity} pairs)`} {shouldRecall && <PackageArrowBendUpLeft />}
									</span>
								</SelectItem>
							)
						})}
					</SelectGroup>
				</SelectContent>
			</Select>
		</Div>
	)
}

export default OrderListSelect
