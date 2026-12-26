import { zodResolver } from '@hookform/resolvers/zod'
import { PopoverClose } from '@radix-ui/react-popover'
import { useQueryClient } from '@tanstack/react-query'
import { Trash2 } from 'lucide-react'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'

import { cn } from '@common/utils/cn'
import { Div } from '@components/customs/div'
import { MultiSelectFieldControl } from '@components/forms/multi-select'
import { Button, buttonVariants } from '@components/ui/button'
import { Form as FormProvider } from '@components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@components/ui/popover'
import { StockFlow } from '@features/finished-goods/constants/enums'
import { useGetScanningEpcs } from '@features/finished-goods/hooks/use-finished-goods-epc-request'
import { deleteScannedEpcsSchema } from '@features/finished-goods/schemas/delete-epc.schema'
import { useDeleteEpcMutation } from '../../../hooks/use-outbound-request'

type DeleteSizePopoverProps = {
	data: {
		mo_no: string
		size_numcode: string
	}
}

const DeleteSizePopover: React.FC<DeleteSizePopoverProps> = ({ data }) => {
	const { t } = useTranslation()
	const [open, setOpen] = useState<boolean>(false)
	const form = useForm({
		resolver: zodResolver(deleteScannedEpcsSchema),
		mode: 'onChange'
	})

	const queryClient = useQueryClient()
	const { data: availableEpcs, isLoading } = useGetScanningEpcs(
		StockFlow.OUTBOUND,
		{
			['mo_no:eq']: data.mo_no,
			['size_numcode:eq']: data.size_numcode
		},
		{ enabled: open }
	)

	const { mutateAsync: deleteAsync, isPending } = useDeleteEpcMutation()

	const handleDeleteEpcs = async (data) => {
		await deleteAsync(data)
		setOpen(false)
		form.reset()
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				className='peer opacity-0 group-hover/cell:opacity-100 data-[state=open]:opacity-100'
				onMouseEnter={() =>
					queryClient.prefetchQuery({
						queryKey: [
							'SCANNING_EPCS',
							StockFlow.OUTBOUND,
							{
								['mo_no:eq']: data.mo_no,
								['size_numcode:eq']: data.size_numcode
							}
						]
					})
				}>
				<Trash2 className='stroke-destructive' />
			</PopoverTrigger>
			<PopoverContent align='start' className='w-96' side='bottom'>
				<FormProvider {...form}>
					<Form onSubmit={form.handleSubmit(handleDeleteEpcs)}>
						<MultiSelectFieldControl
							datalist={availableEpcs}
							label={t('ns_common:common_fields.quantity')}
							labelField='epc'
							loading={isLoading}
							maxCount={2}
							name='epcs'
							valueField='epc'
						/>
						<Div className='flex items-center justify-end gap-x-2'>
							<Div className='flex items-stretch justify-end gap-x-1'>
								<PopoverClose
									type='button'
									className={cn(
										buttonVariants({
											variant: 'outline'
										})
									)}>
									{t('ns_common:actions.cancel')}
								</PopoverClose>
								<Button disabled={isPending} type='submit' variant='destructive'>
									{t('ns_common:actions.delete')}
								</Button>
							</Div>
						</Div>
					</Form>
				</FormProvider>
			</PopoverContent>
		</Popover>
	)
}

const Form = tw.form`flex flex-col items-stretch gap-y-6`

export default DeleteSizePopover
