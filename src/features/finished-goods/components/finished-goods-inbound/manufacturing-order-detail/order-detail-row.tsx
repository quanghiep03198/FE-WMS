import type { CheckedState } from '@radix-ui/react-checkbox'
import { sortBy } from 'lodash-es'
import { ArrowLeftRight, Combine, LoaderCircle, PackageArrowBendUpLeft } from 'lucide-react'
import { Fragment, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { FALLBACK_VALUE } from '@common/constants/constants'
import { UserRole } from '@common/constants/enums'
import { cn } from '@common/utils/cn'
import formatIntlNumber from '@common/utils/format-intl-number'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import RoleBaseAccessControl from '@components/guards/role-base-access-control'
import { NestedCell, NestedColumn, NestedTable } from '@components/shared/horizontal-nested-table'
import { Checkbox } from '@components/ui/checkbox'
import { TableCell, TableRow } from '@components/ui/table'
import { useResolveIneligibleRestockEpcs } from '@features/finished-goods/hooks/use-finished-goods-epc-request'
import { type OrderItem } from '@features/finished-goods/types'
import { useOrderDetailContext } from '../../../contexts/finished-goods-inbound/order-detail-context'
import DeleteOrderPopover from './delete-order-popover'
import DeleteSizePopover from './delete-size-popover'

type OrderDetailTableRowProps = {
	data: OrderItem
}

const OrderDetailTableRow: React.FC<OrderDetailTableRowProps> = ({ data }) => {
	const { t } = useTranslation()
	const {
		selectedRows,
		pushSelectedRow,
		pullSelectedRow,
		setExchangeOrderDialogOpen,
		setExchangeEpcDialogOpen,
		setFillEpcDataDialogOpen,
		setDefaultExchangeEpcFormValues,
		setDefaultExchangeOrderFormValues
	} = useOrderDetailContext(
		'selectedRows',
		'pushSelectedRow',
		'pullSelectedRow',
		'setFillEpcDataDialogOpen',
		'setExchangeOrderDialogOpen',
		'setExchangeEpcDialogOpen',
		'setDefaultExchangeEpcFormValues',
		'setDefaultExchangeOrderFormValues'
	)

	const hasSomeRowMatch = useMemo(() => {
		if (!selectedRows || selectedRows.length === 0) return false
		return (
			data?.color_sn === selectedRows[0].color_sn &&
			data?.factory_shoes_style === selectedRows[0].factory_shoes_style
		)
	}, [selectedRows])

	const handleToggleSelectRow = (checked: CheckedState, data: any) => {
		if (checked) {
			pushSelectedRow(data)
		} else {
			pullSelectedRow(data)
		}
	}

	const aggregateSizeCount = useMemo(
		() =>
			Array.isArray(data?.sizes)
				? data.sizes.reduce((acc, curr) => {
						return acc + curr.count
					}, 0)
				: 0,
		[data]
	)

	const shouldRecallNeeded = data?.previous_status === 'instock'

	return (
		<TableRow
			aria-invalid={shouldRecallNeeded}
			className={cn(
				'group/row w-full transition-all duration-500 aria-invalid:text-destructive',
				!hasSomeRowMatch && selectedRows.length > 0 && '*:text-muted-foreground/50!'
			)}>
			<TableCell>
				<Checkbox
					checked={selectedRows.some((row) => row.mo_no === data?.mo_no)}
					disabled={!hasSomeRowMatch && selectedRows.length > 0}
					onCheckedChange={(checked) =>
						handleToggleSelectRow(checked, {
							mo_no: data?.mo_no,
							factory_shoes_style: data?.factory_shoes_style,
							color_sn: data?.color_sn,
							count: aggregateSizeCount
						})
					}
				/>
			</TableCell>
			<TableCell className='group/cell group-aria-invalid/row:text-destructive'>
				<Div className='flex items-center gap-x-2'>
					{data?.mo_no ?? FALLBACK_VALUE}

					<RoleBaseAccessControl
						authorizedRoles={[UserRole.ADMIN, UserRole.FG_WAREHOUSE_STAFF, UserRole.MANAGER]}
						mode='invisible'>
						{data?.mo_no === FALLBACK_VALUE ? (
							<button
								className='opacity-0 duration-100 group-hover/cell:opacity-100'
								onClick={() => setFillEpcDataDialogOpen(true)}>
								<Combine size={18} />
							</button>
						) : (
							<Tooltip message={t('ns_inoutbound:titles.exchange_order')}>
								<button
									className='opacity-0 duration-100 group-hover/cell:opacity-100'
									onClick={() => {
										setExchangeOrderDialogOpen(true)
										setDefaultExchangeOrderFormValues({
											mo_no: data?.mo_no,
											previous_status: data?.previous_status,
											color_sn: data?.color_sn,
											factory_shoes_style: data?.factory_shoes_style,
											scanned_quantity: aggregateSizeCount
										})
									}}>
									<ArrowLeftRight className='stroke-active' />
								</button>
							</Tooltip>
						)}
					</RoleBaseAccessControl>
				</Div>
			</TableCell>
			<TableCell>{data?.factory_shoes_style}</TableCell>
			<TableCell>{data?.color_sn}</TableCell>
			<TableCell className='p-0'>
				<NestedTable onContextMenu={(e) => e.preventDefault()}>
					{Array.isArray(data?.sizes) &&
						sortBy(data.sizes, 'size_numcode').map((size) => (
							<NestedColumn className='min-w-24 basis-24' key={size?.size_numcode}>
								<NestedCell className='bg-table-head font-medium'>
									<Div className='flex items-center gap-x-2'>
										{size?.size_numcode}
										<Fragment>
											<Tooltip message={t('ns_inoutbound:titles.exchange_order')}>
												<button
													onClick={() => {
														setExchangeEpcDialogOpen(true)
														setDefaultExchangeEpcFormValues({
															mo_no: data.mo_no,
															size_numcode: size.size_numcode,
															previous_status: data.previous_status,
															scanned_quantity: size.count
														})
													}}>
													<ArrowLeftRight className='opacity-0 duration-100 group-hover/cell:opacity-100 stroke-active group-has-[button[data-state=open]]/cell:opacity-100' />
												</button>
											</Tooltip>

											{!shouldRecallNeeded && (
												<DeleteSizePopover
													data={{
														mo_no: data?.mo_no,
														size_numcode: size?.size_numcode
													}}
												/>
											)}
										</Fragment>
									</Div>
								</NestedCell>
								<NestedCell>{formatIntlNumber(size?.count)}</NestedCell>
							</NestedColumn>
						))}
				</NestedTable>
			</TableCell>
			<TableCell align='right' className='font-medium'>
				{formatIntlNumber(aggregateSizeCount)}
			</TableCell>
			<TableCell align='center'>
				{shouldRecallNeeded ? (
					<ResolveIneligibleRestockEpcsButton manufacturingOrder={data?.mo_no} />
				) : (
					<DeleteOrderPopover data={{ mo_no: data?.mo_no }} />
				)}
			</TableCell>
		</TableRow>
	)
}

const ResolveIneligibleRestockEpcsButton: React.FC<{ manufacturingOrder: string }> = ({
	manufacturingOrder
}: {
	manufacturingOrder: string
}) => {
	const { t } = useTranslation()

	const { mutateAsync, isPending } = useResolveIneligibleRestockEpcs()

	const handleClick = async () => {
		await mutateAsync(manufacturingOrder)
	}

	return (
		<Tooltip message={t('ns_inoutbound:inoutbound_actions.restock')} triggerProps={{ asChild: true }}>
			<button disabled={isPending} onClick={handleClick}>
				{isPending ? (
					<LoaderCircle className='stroke-foreground animate-spin' />
				) : (
					<PackageArrowBendUpLeft className='stroke-foreground' />
				)}
			</button>
		</Tooltip>
	)
}

export default OrderDetailTableRow
