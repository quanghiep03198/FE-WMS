import { zodResolver } from '@hookform/resolvers/zod'
import { useMemoizedFn } from 'ahooks'
import { HttpStatusCode } from 'axios'
import type { AxiosError } from 'axios'
import { Check, LoaderCircle, PackageArrowBendUpLeft, PackagePlus, TriangleAlert, Undo, X } from 'lucide-react'
import React, { Activity, Fragment, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useForm } from 'react-hook-form'
import type { Resolver } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import tw from 'tailwind-styled-components'

import { FALLBACK_VALUE } from '@common/constants/constants'
import { cn } from '@common/utils/cn'
import { Alert, AlertClose, AlertContent, AlertDescription, AlertTitle } from '@components/customs/alert'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { ComboboxFieldControl } from '@components/forms/combobox'
import { SelectFieldControl } from '@components/forms/select'
import { Button } from '@components/ui/button'
import { FormControl, FormField, FormItem, FormLabel, FormMessage, Form as FormProvider } from '@components/ui/form'
import { Input } from '@components/ui/input'
import { RadioGroup, RadioGroupItem } from '@components/ui/radio-group'
import { useGetAssemblyLineQuery } from '@features/department/hooks/use-department-request'
import { FinishedGoodsStockAction, StockTransactionPurpose } from '@features/finished-goods/constants/enums'
import { useGetWarehouseQuery } from '@features/warehouse/hooks/use-warehouse-request'
import { useGetStorageLocationByWarehouseQuery } from '@features/warehouse/hooks/use-warehouse-storage-request'
import useMediaQuery from '@hooks/use-media-query'
import { usePageContext } from '../../../contexts/finished-goods-inbound/page-context'
import { useGetScanningInboundEpcQuery, useUpdateStockVariationMutation } from '../../../hooks/use-inbound-request'
import type { FormValues, StockBalancesPayload } from '../../../schemas/inoutbound.schema'
import { outboundSchema, stockBalancesSchema } from '../../../schemas/inoutbound.schema'

const InoutboundForm: React.FC = () => {
	const { selectedDevice, selectedOrder, selectedOrderStatus, scanningStatus, setScannedEpc } = usePageContext(
		'selectedDevice',
		'selectedOrder',
		'selectedOrderStatus',
		'scanningStatus',
		'setScannedEpc'
	)
	const { t, i18n } = useTranslation()
	const [action, setAction] = useState<FinishedGoodsStockAction>(FinishedGoodsStockAction.STOCK_IN)
	const isMobileScreen = useMediaQuery('(min-width: 320px) and (max-width: 1023px)')

	const form = useForm<FormValues>({
		resolver: zodResolver(
			action === FinishedGoodsStockAction.STOCK_IN ? stockBalancesSchema : outboundSchema
		) as unknown as Resolver<FormValues>,
		defaultValues: {
			action: FinishedGoodsStockAction.STOCK_IN,
			purpose: StockTransactionPurpose.STOCK_IN,
			warehouse: '',
			storage_location: '',
			assembly_line: ''
		},
		mode: 'onChange'
	})

	const warehouse = form.watch('warehouse')

	const { data: warehouseOptions, isLoading } = useGetWarehouseQuery()

	const { data: assemblyLines } = useGetAssemblyLineQuery()
	const { data: currentEpcData } = useGetScanningInboundEpcQuery()
	const { data: storageLocations } = useGetStorageLocationByWarehouseQuery(warehouse)

	const translatedAssemblyLines = useMemo(() => {
		if (!Array.isArray(assemblyLines)) return []
		return assemblyLines
			.map((item) => ({
				_id: item._id,
				name: item.name[i18n.language]
			}))
			.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, alphabetic: true }))
	}, [assemblyLines, i18n.language])

	const { mutateAsync, isPending, isError, error, reset } = useUpdateStockVariationMutation()

	const handleResetForm = useMemoizedFn(() => {
		form.reset({
			...form.getValues(),
			assembly_line: '',
			warehouse: '',
			storage_location: ''
		})
	})

	// Reset form when all actions are reset
	useEffect(() => {
		if (typeof scanningStatus === 'undefined') {
			handleResetForm()
		}
	}, [scanningStatus])

	useEffect(() => {
		form.setValue(
			'purpose',
			action === FinishedGoodsStockAction.STOCK_IN
				? StockTransactionPurpose.STOCK_IN
				: StockTransactionPurpose.RECALL
		)
	}, [action])

	const handleSubmit = async (data: FormValues) => {
		try {
			await mutateAsync({
				...data,
				mo_no: selectedOrder === FALLBACK_VALUE ? null : selectedOrder.split('/')[0],
				previous_status: selectedOrderStatus,
				inbound_device_sn: selectedDevice
			} as StockBalancesPayload)
			// * Always select all scanned order after performing update stock
			setScannedEpc(currentEpcData!)
			toast.success(t('ns_common:notification.success'))
		} catch {
			toast.error(t('ns_common:notification.error'))
		}
	}

	const canSubmit =
		selectedOrder === 'all' ||
		isPending ||
		(action === FinishedGoodsStockAction.STOCK_IN && selectedOrderStatus === 'instock')

	return (
		<Fragment>
			{createPortal(
				<Alert data-state={isError && error?.status === HttpStatusCode.BadRequest ? 'open' : 'closed'}>
					<TriangleAlert className='fill-destructive-foreground stroke-destructive' size={40} strokeWidth={2} />
					<AlertContent>
						<AlertTitle>{t('ns_common:titles.caution')}</AlertTitle>
						<AlertDescription>
							{(error as AxiosError<ResponseBody<void>>)?.response?.data?.message}
						</AlertDescription>
					</AlertContent>
					<Tooltip
						contentProps={{ side: 'left' }}
						message={t('ns_common:actions.dismiss')}
						triggerProps={{ asChild: true }}>
						<AlertClose onClick={() => reset()}>
							<X />
						</AlertClose>
					</Tooltip>
				</Alert>,
				document.body
			)}
			<Div className='space-y-6'>
				<FormProvider {...form}>
					<Form onSubmit={form.handleSubmit(handleSubmit)}>
						<Div className='col-span-full'>
							<FormField
								name='action'
								render={({ field }) => (
									<FormItem>
										<FormMessage />
										<RadioGroup
											className='grid grid-cols-2'
											defaultValue={FinishedGoodsStockAction.STOCK_IN}
											value={field.value}
											onValueChange={(value) => {
												field.onChange(value)
												setAction(value as FinishedGoodsStockAction)
												handleResetForm()
											}}>
											<FormItem>
												<StyledFormLabel
													aria-checked={field.value === FinishedGoodsStockAction.STOCK_IN}
													htmlFor={FinishedGoodsStockAction.STOCK_IN}
													role='checkbox'
													tabIndex={0}>
													<FormControl>
														<RadioGroupItem
															className='hidden'
															id={FinishedGoodsStockAction.STOCK_IN}
															value={FinishedGoodsStockAction.STOCK_IN}
														/>
													</FormControl>
													<PackagePlus size={18} />
													{t('ns_inoutbound:action_types.stock_in')}
													<Check
														aria-checked={field.value === FinishedGoodsStockAction.STOCK_IN}
														className='ml-auto scale-75 opacity-0 transition-[scale,opacity] duration-200 aria-checked:opacity-100'
														size={24}
													/>
												</StyledFormLabel>
											</FormItem>
											<FormItem>
												<StyledFormLabel
													aria-checked={field.value == FinishedGoodsStockAction.STOCK_OUT}
													htmlFor={FinishedGoodsStockAction.STOCK_OUT}
													role='radio'
													tabIndex={0}>
													<FormControl>
														<RadioGroupItem
															className='sr-only'
															id={FinishedGoodsStockAction.STOCK_OUT}
															value={FinishedGoodsStockAction.STOCK_OUT}
														/>
													</FormControl>
													<PackageArrowBendUpLeft size={18} />
													{t('ns_inoutbound:action_types.recall')}
													<Check
														aria-checked={field.value === FinishedGoodsStockAction.STOCK_OUT}
														className='ml-auto scale-75 opacity-0 transition-[scale,opacity] duration-200 aria-checked:opacity-100'
														size={24}
													/>
												</StyledFormLabel>
											</FormItem>
										</RadioGroup>
									</FormItem>
								)}
							/>
						</Div>
						<Div
							className={cn(
								'sm:col-span-full',
								action === FinishedGoodsStockAction.STOCK_IN ? 'col-span-1' : 'col-span-full'
							)}>
							<FormField
								name='purpose'
								render={({ field }) => (
									<FormItem>
										<FormLabel>{t('ns_common:common_fields.actions')}</FormLabel>
										<Div className='border-input bg-background aria-disabled:text-muted-foreground flex h-9 w-full items-center rounded-md border px-3 py-1 text-sm shadow-sm'>
											{form.watch('purpose') === StockTransactionPurpose.STOCK_IN
												? t('ns_inoutbound:inoutbound_actions.normal_import')
												: t('ns_inoutbound:inoutbound_actions.recall')}
											<Input
												className='text-foreground h-max w-full border-none px-0 shadow-none focus-within:outline-none focus:border-none'
												placeholder={t('ns_common:actions.select_database')}
												readOnly={true}
												type='hidden'
												value={field.value}
												onChange={field.onChange}
											/>
										</Div>
									</FormItem>
								)}
							/>
						</Div>
						<Activity mode={action === FinishedGoodsStockAction.STOCK_IN ? 'visible' : 'hidden'}>
							<Div className='col-span-1 sm:col-span-full'>
								<SelectFieldControl
									datalist={translatedAssemblyLines}
									label={t('ns_erp:fields.assembly_line')}
									labelField='name'
									name='assembly_line'
									valueField='_id'
								/>
							</Div>
							<Div className='col-span-1 sm:col-span-full'>
								<SelectFieldControl
									datalist={warehouseOptions ?? []}
									disabled={isLoading}
									label={t('ns_inoutbound:labels.io_archive_warehouse')}
									labelField='name'
									name='warehouse'
									valueField='_id'
								/>
							</Div>
							<Div className='col-span-1 sm:col-span-full'>
								<ComboboxFieldControl
									datalist={storageLocations}
									disabled={warehouseOptions?.length === 0}
									label={t('ns_inoutbound:labels.io_storage_location')}
									labelField='name'
									name='storage_location'
									shouldFilter={true}
									valueField='_id'
								/>
							</Div>
						</Activity>
						<Div className='col-span-full grid grid-cols-2 gap-x-2'>
							<Button
								className='w-full'
								disabled={canSubmit}
								size={isMobileScreen ? 'lg' : 'default'}
								type='submit'>
								{isPending ? (
									<LoaderCircle aria-busy={isPending} className='aria-busy:animate-spin' />
								) : (
									<Check aria-busy={isPending} className='aria-busy:animate-spin' />
								)}
								{t('ns_common:actions.save')}
							</Button>
							<Button
								className='gap-x-2 sm:w-full md:w-full'
								size={isMobileScreen ? 'lg' : 'default'}
								type='reset'
								variant='outline'
								onClick={handleResetForm}>
								<Undo /> {t('ns_common:actions.reset')}
							</Button>
						</Div>
					</Form>
				</FormProvider>
			</Div>
		</Fragment>
	)
}

const Form = tw.form`grid grid-cols-2 gap-x-2 gap-y-6 max-h-full`
const StyledFormLabel = tw(FormLabel)<React.ComponentProps<typeof FormLabel>>`
	flex cursor-pointer select-none gap-x-2 items-center rounded-(--radius) border p-6 font-medium transition-colors duration-200 sm:px-4 aria-checked:bg-secondary aria-checked:text-secondary-foreground
`

export default InoutboundForm
