import { BadgeCheck, LoaderCircle, LockOpen, TriangleAlert, Undo2 } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Alert, AlertDescription, AlertTitle } from '@components/ui/alert'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
	AlertDialogTrigger
} from '@components/ui/alert-dialog'
import { Button } from '@components/ui/button'
import { Skeleton } from '@components/ui/skeleton'
import {
	useCheckoutInventoryAuditMutation,
	useRollbackInventoryAuditMutation
} from '@features/inventory/hooks/use-inventory-audit-request'
import useQueryParams from '@hooks/use-query-params'

type CheckoutInventoryAuditConfirmDialogProps = {
	isClosed: boolean
	isPlaceholder: boolean
	isLoading
	isRollbackEligible
}

const CheckoutInventoryAuditConfirmDialog: React.FC<CheckoutInventoryAuditConfirmDialogProps> = ({
	isLoading,
	isClosed,
	isPlaceholder,
	isRollbackEligible
}) => {
	const { t } = useTranslation()
	const { isPending: isCheckingOut, mutateAsync: checkout } = useCheckoutInventoryAuditMutation()
	const { isPending: isRollingBack, mutateAsync: rollback } = useRollbackInventoryAuditMutation()
	const { searchParams } = useQueryParams<{ 'month:eq': string }>()

	if (isLoading) return <Skeleton className='w-40 h-9' variant='shimmer' />

	if (isPlaceholder) return null

	if (isClosed && !isRollbackEligible) return <ClosedInventoryAuditAlert />

	if (isClosed && isRollbackEligible)
		return (
			<Button variant='destructive' onClick={() => rollback()}>
				{isRollingBack ? <LoaderCircle className='animate-spin' /> : <Undo2 />}
				{isRollingBack ? t('ns_common:status.processing') : t('ns_common:actions.rollback')}
			</Button>
		)

	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button disabled={isCheckingOut || isClosed || isPlaceholder}>
					{isCheckingOut ? <LoaderCircle className='animate-spin' /> : !isClosed ? <LockOpen /> : null}
					{isCheckingOut
						? t('ns_common:status.processing')
						: isPlaceholder
							? t('ns_inoutbound:inoutbound_actions.close_monthly_inventory')
							: isClosed
								? t('ns_common:status.confirmed')
								: t('ns_inoutbound:inoutbound_actions.close_monthly_inventory', {
										month: searchParams['month:eq']
									})}
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader className='grid grid-cols-[auto_1fr] gap-x-6'>
					<AlertDialogMedia className='bg-destructive/20 col-start-1 row-span-2 size-12 rounded-full'>
						<TriangleAlert size={20} stroke='var(--destructive)' strokeWidth={1.5} />
					</AlertDialogMedia>
					<AlertDialogTitle className='col-start-2'>
						{t('ns_inoutbound:titles.close_monthly_inventory')}
					</AlertDialogTitle>
					<AlertDialogDescription className='col-start-2'>
						{t('ns_inoutbound:description.close_monthly_inventory')}
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>{t('ns_common:actions.cancel')}</AlertDialogCancel>
					<AlertDialogAction onClick={() => checkout()}>{t('ns_common:actions.confirm')}</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	)
}

const ClosedInventoryAuditAlert: React.FC = () => {
	const { t } = useTranslation()
	const { searchParams } = useQueryParams<{ 'month:eq': string }>()

	return (
		<Alert className='w-auto'>
			<BadgeCheck className='stroke-success' />
			<AlertTitle>{t('ns_common:status.confirmed')}</AlertTitle>
			<AlertDescription>
				{t('ns_inoutbound:description.monthly_inventory_already_closed', {
					year_month: searchParams['month:eq']
				})}
			</AlertDescription>
		</Alert>
	)
}

export default CheckoutInventoryAuditConfirmDialog
