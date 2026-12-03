import { zodResolver } from '@hookform/resolvers/zod'
import { useIsFetching } from '@tanstack/react-query'
import { useBoolean } from 'ahooks'
import { format } from 'date-fns'
import { Check, LoaderCircle, Pencil, TriangleAlert, X } from 'lucide-react'
import React, { Fragment, useMemo, useRef } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'

import { Languages, UserRole } from '@common/constants/enums'
import { cn } from '@common/utils/cn'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { InputFieldControl } from '@components/forms/input'
import RoleBaseAccessControl from '@components/guards/role-base-access-control'
import { Button } from '@components/ui/button'
import { Form } from '@components/ui/form'
import type { IMonthlyInventoryAudit } from '@features/inventory/types'
import useQueryParams from '@hooks/use-query-params'
import { InventoryAuditQueryKeys, useInventoryAuditMutation } from '../../hooks/use-inventory-audit-request'
import type { InventoryAuditFormValues } from '../../schemas/inventory-audit.schema'
import { reportDataSchema } from '../../schemas/inventory-audit.schema'
import type { BaseUpdateUpdateQuery } from '../../types'

type InventoryReportDetailTableProps = {
	queries: Omit<BaseUpdateUpdateQuery, 'size_numcode'>
	data: IMonthlyInventoryAudit['size_ledger']
	canUpdate: boolean
}

export const InventoryReportDetailTable: React.FC<InventoryReportDetailTableProps> = ({ queries, data, canUpdate }) => {
	const { t, i18n } = useTranslation()

	const { searchParams } = useQueryParams<{ 'month:eq': string }>({ 'month:eq': format(new Date(), 'yyyy-MM') })

	// * Handle toggle enable editing
	const [isEditing, { setTrue: enableEditing, setFalse: disableEditing }] = useBoolean(false)

	const form = useForm<InventoryAuditFormValues>({
		shouldUseNativeValidation: true,
		reValidateMode: 'onChange',
		mode: 'onChange',
		resolver: zodResolver(reportDataSchema),
		defaultValues: {
			data: data.map((item) => ({
				size_numcode: item.size_numcode,
				supplemental_stocked_in_qty: item.supplemental_stocked_in_qty ?? 0,
				supplemental_shipped_out_qty: item.supplemental_shipped_out_qty ?? 0
			}))
		}
	})
	const { fields } = useFieldArray({ name: 'data', control: form.control })
	const abortControllerRef = useRef<AbortController>(new AbortController())

	// * Implement optimistic update on save manual changes
	const { mutateAsync, isPending, isError } = useInventoryAuditMutation(queries, abortControllerRef.current.signal)

	const handleCancelUpdate = () => {
		if (abortControllerRef.current) abortControllerRef.current.abort()
		disableEditing()
		form.reset({
			data: data.map((item) => ({
				size_numcode: item.size_numcode,
				supplemental_stocked_in_qty: item.supplemental_stocked_in_qty,
				supplemental_shipped_out_qty: item.supplemental_shipped_out_qty
			}))
		})
	}

	const handleStartUpdate = () => {
		if (abortControllerRef.current && abortControllerRef.current.signal.aborted) {
			abortControllerRef.current = new AbortController()
		}
		enableEditing()
	}

	const fetchingQueries = useIsFetching({
		queryKey: [InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams],
		exact: true,
		type: 'active',
		stale: false
	})

	const isLoading = useMemo(
		() => form.formState.isSubmitting || isPending || fetchingQueries > 0,
		[isPending, fetchingQueries, form.formState]
	)

	const handleSaveChanges = async ({ data }: InventoryAuditFormValues) => {
		await mutateAsync(data)
		disableEditing()
	}

	return (
		<ScrollArea>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(handleSaveChanges)}>
					<Table>
						{Array.isArray(data) && data.length > 0 ? (
							<Fragment>
								<TableRow>
									<TableVerticalHeader>Size</TableVerticalHeader>
									{data.map((item) => (
										<TableCellHead key={item.size_numcode}>{item.size_numcode}</TableCellHead>
									))}
								</TableRow>
								<TableRow>
									<TableVerticalHeader>{t('ns_erp:fields.mo_size_qty')}</TableVerticalHeader>
									{data.map((item) => (
										<TableCell key={item.size_numcode}>{item.order_qty}</TableCell>
									))}
								</TableRow>
								<TableRow>
									<TableVerticalHeader>{t('ns_erp:fields.total_init_qty')}</TableVerticalHeader>
									{data.map((item) => (
										<TableCell key={item.size_numcode}>{item.beginning_inventory_qty}</TableCell>
									))}
								</TableRow>
								<TableRow>
									<TableVerticalHeader>{t('ns_erp:fields.inbound_qty')}</TableVerticalHeader>
									{data.map((item) => (
										<TableCell key={item.size_numcode}>{item.stocked_in_qty}</TableCell>
									))}
								</TableRow>
								<TableRow>
									<TableVerticalHeader>{t('ns_erp:fields.outbound_qty')}</TableVerticalHeader>
									{data.map((item) => (
										<TableCell key={item.size_numcode}>{item.shipped_out_qty}</TableCell>
									))}
								</TableRow>
								<TableRow>
									<TableVerticalHeader>
										{i18n.language === Languages.VIETNAMESE
											? t('ns_common:actions.increment')
											: t('ns_erp:fields.actual_instock_qty')}
									</TableVerticalHeader>
									{fields.length > 0 &&
										fields.map((field, index) => {
											const error = form.getFieldState(`data.${index}.supplemental_stocked_in_qty`).error
											return (
												<TableCell
													aria-invalid={!!error}
													className='aria-invalid:bg-destructive p-0'
													key={field.id}>
													<InputFieldControl
														disabled={!isEditing || isLoading}
														errorMessageVariant='tooltip'
														name={`data.${index}.supplemental_stocked_in_qty`}
														type='number'
														className={cn(
															'aria-invalid:bg-destructive/20 h-auto w-full rounded-none border-none bg-transparent p-0 whitespace-nowrap shadow-none focus:outline-none',
															form.watch(`data.${index}.supplemental_stocked_in_qty`) !== 0
																? 'text-destructive disabled:text-destructive/80'
																: 'text-foreground'
														)}
													/>
												</TableCell>
											)
										})}
								</TableRow>
								<TableRow>
									<TableVerticalHeader>
										{i18n.language === Languages.VIETNAMESE
											? t('ns_common:actions.decrement')
											: t('ns_erp:fields.actual_outstock_qty')}
									</TableVerticalHeader>
									{fields.length > 0 &&
										fields.map((field, index) => {
											const error = form.getFieldState(`data.${index}.supplemental_shipped_out_qty`).error
											return (
												<TableCell
													aria-invalid={!!error}
													className='aria-invalid:bg-destructive/20 p-0'
													key={field.id}>
													<InputFieldControl
														disabled={!isEditing || isLoading}
														errorMessageVariant='tooltip'
														name={`data.${index}.supplemental_shipped_out_qty`}
														type='number'
														className={cn(
															'aria-invalid:bg-destructive/20 h-auto w-full rounded-none border-none p-0 whitespace-nowrap shadow-none focus:outline-none',
															form.watch(`data.${index}.supplemental_shipped_out_qty`) !== 0
																? 'text-destructive disabled:text-destructive/80'
																: 'text-foreground'
														)}
													/>
												</TableCell>
											)
										})}
								</TableRow>
								<TableRow>
									<TableVerticalHeader>{t('ns_erp:fields.final_inventory_qty')}</TableVerticalHeader>
									{data.map((item, index) => {
										const supplementalStockedInQty = form.watch(`data.${index}.supplemental_stocked_in_qty`)
										const supplementalShippedOutQty = form.watch(`data.${index}.supplemental_shipped_out_qty`)
										return (
											<TableCell
												className={cn('hover:ring-primary!', { 'opacity-50': isError })}
												key={item.size_numcode}>
												{item.beginning_inventory_qty +
													item.stocked_in_qty +
													supplementalStockedInQty -
													item.shipped_out_qty -
													supplementalShippedOutQty}
											</TableCell>
										)
									})}
								</TableRow>
							</Fragment>
						) : (
							<Div className='p-10 font-medium'>{t('ns_common:table.no_data')}</Div>
						)}
						{canUpdate && (
							<TableRow className='*:border-none'>
								<TableVerticalHeader className='sticky left-0 w-full! flex-1'>
									<RoleBaseAccessControl
										authorizedRoles={[UserRole.ADMIN, UserRole.MANAGER, UserRole.FG_WAREHOUSE_STAFF]}
										mode='fallback'
										fallbackComponent={
											<Typography
												className='inline-flex items-center gap-x-2 font-normal normal-case'
												color='destructive'
												variant='small'>
												<TriangleAlert />
												{t('ns_auth:notification.viewonly')}
											</Typography>
										}>
										<Div className='inline-grid grid-cols-2 gap-x-2'>
											{isEditing ? (
												<Button
													size='sm'
													type='button'
													variant='secondary'
													onClick={() => handleCancelUpdate()}>
													<X />
													<span>{t('ns_common:actions.cancel')}</span>
												</Button>
											) : (
												<Button
													size='sm'
													type='button'
													variant='outline'
													onClick={() => handleStartUpdate()}>
													<Pencil />
													{t('ns_common:actions.update')}
												</Button>
											)}
											{isEditing && (
												<Button disabled={isLoading} size='sm' type='submit'>
													{isPending ? (
														<LoaderCircle className={cn(isPending && 'animate-spin')} />
													) : (
														<Check className={cn(isPending && 'animate-spin')} />
													)}{' '}
													{isPending
														? t('ns_common:status.processing')
														: isError
															? t('ns_common:actions.retry')
															: t('ns_common:actions.save')}
												</Button>
											)}
										</Div>
									</RoleBaseAccessControl>
								</TableVerticalHeader>
								<TableCell className='flex-1' />
							</TableRow>
						)}
					</Table>
				</form>
			</Form>
		</ScrollArea>
	)
}

const ScrollArea = tw.div`relative max-w-full overflow-x-scroll rounded-md border bg-background`
const Table = tw.div`[&>*>:first-child]:top-0 [&>*>:first-child]:font-medium [&>*>:first-child]:text-table-head-foreground`
const TableVerticalHeader = tw.div`sticky left-0 z-10 lowercase first-letter:uppercase`
const TableRow = tw.div`flex *:px-4 *:border-b *:bg-background *:py-2 *:whitespace-nowrap *:border-r *:last:border-r-0 *:last:flex-1 *:first:basis-52 *:first:min-w-52 [&>:not(:first-child)]:basis-24 [&>:not(:first-child)]:min-w-24`
const TableCell = tw.div`text-foreground text-left`
const TableCellHead = tw.div`text-table-head-foreground font-medium text-left`

InventoryReportDetailTable.displayName = 'InboundReportDetailTable'
