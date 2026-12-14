import { zodResolver } from '@hookform/resolvers/zod'
import type { CheckedState } from '@radix-ui/react-checkbox'
import { useResetState } from 'ahooks'
import { debounce, uniqBy } from 'lodash-es'
import { LoaderCircle, TriangleAlert } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'

import { FALLBACK_VALUE } from '@common/constants/constants'
import { Div } from '@components/customs/div'
import { ComboboxFieldControl } from '@components/forms/combobox'
import { InputFieldControl } from '@components/forms/input'
import { Alert, AlertDescription, AlertTitle } from '@components/ui/alert'
import { Button } from '@components/ui/button'
import { Checkbox } from '@components/ui/checkbox'
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle
} from '@components/ui/dialog'
import { Form as FormProvider } from '@components/ui/form'
import { Label } from '@components/ui/label'
import { FinishedGoodsEpcStatus } from '@features/finished-goods/constants/enums'
import { useOrderDetailContext } from '@features/finished-goods/contexts/finished-goods-inbound/order-detail-context'
import { usePageContext } from '@features/finished-goods/contexts/finished-goods-inbound/page-context'
import { useExchangeEpcMutation } from '@features/finished-goods/hooks/use-finished-goods-mo-request'
import type { ExchangeOrderFormValue } from '@features/finished-goods/schemas/exchange-epc.schema'
import { exchangeOrderSchema } from '@features/finished-goods/schemas/exchange-epc.schema'
import { useSearchManufacturingOrderQuery } from '@features/order/hooks/use-order-request'
import { useGetScanningInboundEpcQuery } from '../../../hooks/use-inbound-request'

const ExchangeOrderFormDialog: React.FC = () => {
	const { t } = useTranslation()
	const [isConfirmed, setIsConfirmed, resetConfirm] = useResetState<CheckedState>(false)
	const checkboxId = useId()
	const timeoutRef = useRef<NodeJS.Timeout | null>(null)
	const [searchTerm, setSearchTerm] = useState<string>('')
	const { scanningStatus, scannedEpc, setScannedEpc } = usePageContext('scanningStatus', 'scannedEpc', 'setScannedEpc')
	const {
		exchangeOrderDialogOpen: open,
		setExchangeOrderDialogOpen: setOpen,
		defaultExchangeOrderFormValues: defaultValues,
		resetSelectedRows
	} = useOrderDetailContext(
		'exchangeOrderDialogOpen',
		'defaultExchangeOrderFormValues',
		'setExchangeOrderDialogOpen',
		'setDefaultExchangeEpcFormValues',
		'resetSelectedRows'
	)

	const { mutateAsync, isPending } = useExchangeEpcMutation()
	const { data: currentEpcData } = useGetScanningInboundEpcQuery()

	const form = useForm<ExchangeOrderFormValue>({
		resolver: zodResolver(exchangeOrderSchema)
	})

	const previousStatus = useWatch({ control: form.control, name: 'previous_status' })
	const shouldAlert = previousStatus === FinishedGoodsEpcStatus.IN_STOCK

	const { data: orderDetail, refetch: fetchExchangableOrder } = useSearchManufacturingOrderQuery(
		searchTerm,
		!!defaultValues?.mo_no,
		defaultValues?.mo_no ? { targetMo: defaultValues.mo_no } : undefined
	)

	useEffect(() => {
		if (!defaultValues) return
		if (timeoutRef.current) clearTimeout(timeoutRef.current)
		timeoutRef.current = setTimeout(() => fetchExchangableOrder(), 200)
		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current)
		}
	}, [searchTerm, defaultValues])

	useEffect(() => {
		if (defaultValues) form.reset(defaultValues)
	}, [defaultValues])

	const handleExchangeEpc = async (data: ExchangeOrderFormValue) => {
		await mutateAsync(data)

		if (scanningStatus === 'disconnected' && Array.isArray(currentEpcData?.data)) {
			setScannedEpc({ ...currentEpcData, data: uniqBy([...scannedEpc.data, ...currentEpcData.data], 'epc') })
		}
		resetSelectedRows()
		setOpen(!open)
	}

	const handleOpenChange = (open: boolean) => {
		setOpen(open)
		if (!open) {
			form.reset()
			resetConfirm()
		}
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogContent className='grid max-w-xl gap-6'>
				<DialogHeader>
					<DialogTitle>{t('ns_inoutbound:titles.exchange_order')}</DialogTitle>
					<DialogDescription>{t('ns_inoutbound:description.exchange_epc_dialog_desc')}</DialogDescription>
				</DialogHeader>
				<FormProvider {...form}>
					<Form className='group' onSubmit={form.handleSubmit(handleExchangeEpc)}>
						<Div className='col-span-full'>
							<InputFieldControl readOnly label={t('ns_erp:fields.mo_no')} name='mo_no' />
						</Div>
						<Div className={defaultValues?.mo_no === FALLBACK_VALUE ? 'col-span-1' : 'col-span-full'}>
							<ComboboxFieldControl
								datalist={orderDetail ?? []}
								description={t('ns_inoutbound:description.transferred_order')}
								label={t('ns_erp:fields.mo_no_actual')}
								labelField='mo_no'
								name='mo_no_actual'
								shouldFilter={false}
								valueField='mo_no'
								onInput={debounce((value) => setSearchTerm(value), 200)}
							/>
						</Div>

						{shouldAlert && (
							<Div className='col-span-full space-y-3'>
								<Alert variant='destructive'>
									<TriangleAlert />
									<AlertTitle>{t('ns_common:titles.caution')}</AlertTitle>
									<AlertDescription>{t('ns_inoutbound:notification.exchange_order_caution')}</AlertDescription>
								</Alert>

								<Div className='inline-flex items-center gap-x-2'>
									<Checkbox
										checked={isConfirmed}
										id={checkboxId}
										onCheckedChange={(value) => setIsConfirmed(value)}
									/>
									<Label htmlFor={checkboxId}>{t('ns_common:confirmation.understand_and_proceed')}</Label>
								</Div>
							</Div>
						)}
						<DialogFooter className='col-span-full'>
							<DialogClose asChild>
								<Button disabled={isPending} variant='secondary'>
									{t('ns_common:actions.cancel')}
								</Button>
							</DialogClose>
							<Button disabled={(shouldAlert && !isConfirmed) || isPending} type='submit'>
								{isPending && <LoaderCircle className='animate-[spin_1.5s_linear_infinite]' />}
								{isPending ? t('ns_common:status.processing') : t('ns_common:actions.confirm')}
							</Button>
						</DialogFooter>
					</Form>
				</FormProvider>
			</DialogContent>
		</Dialog>
	)
}

const Form = tw.form`grid grid-cols-2 gap-x-2 gap-y-6`

export default ExchangeOrderFormDialog
