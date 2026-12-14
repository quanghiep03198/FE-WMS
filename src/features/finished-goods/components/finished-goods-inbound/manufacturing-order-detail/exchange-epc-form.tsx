import { zodResolver } from '@hookform/resolvers/zod'
import type { CheckedState } from '@radix-ui/react-checkbox'
import { usePrevious } from 'ahooks'
import { debounce, uniqBy } from 'lodash-es'
import { LoaderCircle, TriangleAlert } from 'lucide-react'
import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'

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
import { FieldSeparator, FieldSet } from '@components/ui/field'
import { FormDescription, FormLabel, Form as FormProvider } from '@components/ui/form'
import { Label } from '@components/ui/label'
import { FinishedGoodsEpcStatus } from '@features/finished-goods/constants/enums'
import { useUpsertEpcsMatchMutation } from '@features/finished-goods/hooks/use-finished-goods-mo-request'
import type { ExchangeEpcFormValue } from '@features/finished-goods/schemas/exchange-epc.schema'
import { exchangeEpcSchema } from '@features/finished-goods/schemas/exchange-epc.schema'
import { useSearchManufacturingOrderQuery } from '@features/order/hooks/use-order-request'
import { useOrderDetailContext } from '../../../contexts/finished-goods-inbound/order-detail-context'
import { usePageContext } from '../../../contexts/finished-goods-inbound/page-context'

const ExchangeEpcFormDialog: React.FC = () => {
	const { t } = useTranslation()
	const { scannedOrders } = usePageContext('scannedOrders')
	const [searchTerm, setSearchTerm] = useState<string>('')
	const [isConfirmed, setIsConfirmed] = useState<CheckedState>(false)
	const [isExchangeAll, setIsExchangeAll] = useState<CheckedState>(false)
	const checkboxId = useId()

	const { mutateAsync, isPending, isError } = useUpsertEpcsMatchMutation()

	const {
		exchangeEpcDialogOpen: open,
		defaultExchangeEpcFormValues: defaultValues,
		setExchangeEpcDialogOpen: setOpen,
		resetSelectedRows
	} = useOrderDetailContext(
		'exchangeEpcDialogOpen',
		'defaultExchangeEpcFormValues',
		'setExchangeEpcDialogOpen',
		'resetSelectedRows'
	)
	const form = useForm<ExchangeEpcFormValue>({
		resolver: zodResolver(exchangeEpcSchema),
		reValidateMode: 'onChange',
		criteriaMode: 'all',
		mode: 'onChange'
	})
	const quantity = useWatch({ control: form.control, name: 'quantity' })
	const newManufacturingOrder = useWatch({ control: form.control, name: 'mo_no_actual' })
	const scannedQuantity = useWatch({ control: form.control, name: 'scanned_quantity' })
	const previousStatus = useWatch({ control: form.control, name: 'previous_status' })
	const shouldAlert = previousStatus === FinishedGoodsEpcStatus.IN_STOCK

	const shouldFetchSimilarManufacturingOrder =
		typeof defaultValues?.mo_no === 'string' && typeof defaultValues?.size_numcode === 'string'

	const previousQuantity = usePrevious(quantity)
	const { data: availableCommandNumbers, refetch: fetchExchangableOrder } = useSearchManufacturingOrderQuery(
		searchTerm,
		shouldFetchSimilarManufacturingOrder,
		shouldFetchSimilarManufacturingOrder
			? {
					targetMo: defaultValues.mo_no,
					sizeNumber: defaultValues.size_numcode!
				}
			: undefined
	)
	// const { data: orderDetail } = useGetManufacturingOrderQuery(newManufacturingOrder)

	const exchangableOrders = useMemo(() => {
		return uniqBy(
			scannedOrders.filter((item) => item.mo_no !== defaultValues?.mo_no),
			'mo_no'
		)
	}, [defaultValues])

	const timeoutRef = useRef<NodeJS.Timeout | null>(null)

	useEffect(() => {
		form.reset(defaultValues)
	}, [defaultValues])

	useEffect(() => {
		if (!defaultValues) return
		if (timeoutRef.current) clearTimeout(timeoutRef.current)
		timeoutRef.current = setTimeout(() => fetchExchangableOrder(), 200)
		return () => {
			if (!timeoutRef.current) return
			clearTimeout(timeoutRef.current)
		}
	}, [searchTerm])

	const handleToggleSelectAll = (checked: CheckedState) => {
		setIsExchangeAll(checked)
		if (checked) form.setValue('quantity', defaultValues?.scanned_quantity ?? 0)
		else form.setValue('quantity', previousQuantity ?? 0)
	}

	const handleExchangeEpc = async (data: ExchangeEpcFormValue) => {
		await mutateAsync(data)
		resetSelectedRows()
		setOpen(!open)
		setIsExchangeAll(!isExchangeAll)
	}

	const handleOpenChange = (open: boolean) => {
		setOpen(open)
		if (!open) {
			form.reset(defaultValues)
			setIsExchangeAll(false)
		}
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogContent className='grid max-w-lg'>
				<DialogHeader>
					<DialogTitle>{t('ns_inoutbound:titles.exchange_epc')}</DialogTitle>
					<DialogDescription>{t('ns_inoutbound:description.exchange_epc_dialog_desc')}</DialogDescription>
				</DialogHeader>
				<FormProvider {...form}>
					<Form onSubmit={form.handleSubmit(handleExchangeEpc)}>
						<FieldSet>
							<InputFieldControl label={t('ns_erp:fields.mo_no')} name='mo_no' readOnly={true} />
							<InputFieldControl className='col-span-full' label='Size' name='size_numcode' readOnly={true} />
							<ComboboxFieldControl
								className='col-span-full'
								datalist={uniqBy([...exchangableOrders, ...(availableCommandNumbers ?? [])], 'mo_no')}
								label={t('ns_erp:fields.mo_no_actual')}
								labelField='mo_no'
								name='mo_no_actual'
								shouldFilter={false}
								valueField='mo_no'
								placeholder={t('ns_common:form_placeholder.search', {
									object: t('ns_erp:fields.mo_no').toLowerCase()
								})}
								onInput={debounce((value) => setSearchTerm(value), 200)}
								onSelect={(value) => {
									form.reset({
										...form.getValues(),
										mo_no_actual: value
									})
								}}
							/>
							<InputFieldControl
								autoComplete='off'
								className='col-span-1'
								disabled={!newManufacturingOrder}
								min={1}
								name='quantity'
								placeholder='1'
								readOnly={Boolean(isExchangeAll)}
								type='number'
								label={t('ns_common:common_fields.quantity_with_limit', {
									limit: scannedQuantity,
									defaultValue: `Quantity (max ${scannedQuantity})`
								})}
							/>
							<Div className='flex flex-row items-start space-y-0 space-x-3'>
								<Checkbox checked={isExchangeAll} onCheckedChange={handleToggleSelectAll} />
								<Div className='flex flex-col gap-1'>
									<FormLabel>{t('ns_inoutbound:labels.exchange_all')}</FormLabel>
									<FormDescription>{t('ns_inoutbound:description.exchange_all')}</FormDescription>
								</Div>
							</Div>

							{shouldAlert && (
								<Fragment>
									<FieldSeparator />
									<Div className='col-span-full space-y-3'>
										<Alert variant='destructive'>
											<TriangleAlert />
											<AlertTitle>{t('ns_common:titles.caution')}</AlertTitle>
											<AlertDescription>
												{t('ns_inoutbound:notification.exchange_order_caution')}
											</AlertDescription>
										</Alert>

										<Div className='inline-flex items-center gap-x-2'>
											<Checkbox
												checked={isConfirmed}
												id={checkboxId}
												onCheckedChange={(value) => setIsConfirmed(value)}
											/>
											<Label htmlFor={checkboxId}>
												{t('ns_common:confirmation.understand_and_proceed')}
											</Label>
										</Div>
									</Div>
								</Fragment>
							)}
						</FieldSet>
						<DialogFooter className='col-span-full'>
							<DialogClose asChild>
								<Button disabled={isPending} variant='secondary' onClick={() => form.reset()}>
									{t('ns_common:actions.cancel')}
								</Button>
							</DialogClose>
							<Button disabled={isPending || (shouldAlert && !isConfirmed)}>
								{isPending && <LoaderCircle className='animate-[spin_1.5s_linear_infinite]' />}
								{isPending
									? t('ns_common:status.processing')
									: isError
										? t('ns_common:actions.retry')
										: t('ns_common:actions.confirm')}
							</Button>
						</DialogFooter>
					</Form>
				</FormProvider>
			</DialogContent>
		</Dialog>
	)
}

const Form = tw.form`flex flex-col gap-y-6`

export default ExchangeEpcFormDialog
