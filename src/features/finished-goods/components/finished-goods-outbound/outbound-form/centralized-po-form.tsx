'use no memo'

import { zodResolver } from '@hookform/resolvers/zod'
import { useDebounce, useResetState } from 'ahooks'
import type { AxiosError } from 'axios'
import { HttpStatusCode } from 'axios'
import { sortedUniqBy } from 'lodash-es'
import { TriangleAlert, X } from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'

import { FALLBACK_VALUE } from '@common/constants/constants'
import { Alert, AlertClose, AlertContent, AlertDescription, AlertTitle } from '@components/customs/alert'
import ConfirmDialog from '@components/customs/confirm-dialog'
import { Tooltip } from '@components/customs/tooltip'
import { MultiSelectFieldControl } from '@components/forms/multi-select'
import { Form as FormProvider } from '@components/ui/form'
import { useSearchPurchaseOrderQuery } from '@features/order/hooks/use-order-request'
import { usePageContext } from '../../../contexts/finished-goods-outbound/page-context'
import { useStockOutMutation } from '../../../hooks/use-outbound-request'
import type { StandardOutboundFormValues } from '../../../schemas/outbound.schema'
import { standardOutboundValidator } from '../../../schemas/outbound.schema'
import FormSubmission from './form-submission'
import PurchaseOrderAutoComplete from './purchase-order-autocomplete'

const CentralizedPoOutboundForm: React.FC = () => {
	const [searchTerm, setSearchTerm, resetSearchTerm] = useResetState<string>('')
	const { scannedOrders } = usePageContext('scannedOrders')
	const { t } = useTranslation()
	const form = useForm<StandardOutboundFormValues>({
		resolver: zodResolver(standardOutboundValidator),
		defaultValues: {
			po: '',
			mo_no: []
		},
		mode: 'onChange'
	})

	const [shouldAlert, setShouldAlert] = useState<boolean>(false)
	const value = useWatch({ control: form.control, name: 'po' })
	const debouncedSearchTerm = useDebounce(value, { wait: 500 })

	const { data: purchaseOrders } = useSearchPurchaseOrderQuery(debouncedSearchTerm)

	const { mutateAsync, isPending, isError, error, reset } = useStockOutMutation()

	const filteredOrders = useMemo(() => {
		if (!Array.isArray(scannedOrders)) return []
		const result = scannedOrders.filter(
			({ mo_no }) => mo_no.trim().toLowerCase().includes(searchTerm.trim().toLowerCase()) && mo_no !== FALLBACK_VALUE
		)
		const selectedOrders = form.watch('mo_no').map((value) => ({ mo_no: value }))
		return sortedUniqBy([...result, ...selectedOrders], (item) => item.mo_no)
	}, [searchTerm, scannedOrders])

	const handleSubmit = async (data: StandardOutboundFormValues) => {
		const shouldAlert = !!value && !purchaseOrders?.some((po) => po?.po === value)
		setShouldAlert(shouldAlert)
		if (shouldAlert) return
		await handleConfirm(data)
	}

	const handleConfirm = async (data: StandardOutboundFormValues) => {
		await mutateAsync(data)
		form.reset()
		resetSearchTerm()
		setShouldAlert(false)
	}

	return (
		<Fragment>
			{createPortal(
				<Alert data-state={isError && error?.status === HttpStatusCode.BadRequest ? 'open' : 'closed'}>
					<TriangleAlert
						className='fill-destructive-foreground stroke-destructive'

						size={40}
						strokeWidth={2}
					/>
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
			<FormProvider {...form}>
				<Form onSubmit={form.handleSubmit(handleSubmit)}>
					<PurchaseOrderAutoComplete />
					<MultiSelectFieldControl
						datalist={filteredOrders}
						label={t('ns_erp:fields.mo_no')}
						labelField='mo_no'
						name='mo_no'
						search={searchTerm}
						shouldFilter={false}
						valueField='mo_no'
						onInput={(value) => setSearchTerm(value)}
					/>
					<FormSubmission isError={isError} isPending={isPending} />
				</Form>
			</FormProvider>
			<ConfirmDialog
				description={t('ns_inoutbound:notification.posible_incorrect_po')}
				isError={isError}
				isPending={isPending}
				open={shouldAlert}
				title={t('ns_common:titles.caution')}
				onCancel={() => setShouldAlert(false)}
				onConfirm={() => handleConfirm(form.getValues())}
			/>
		</Fragment>
	)
}

const Form = tw.form`grid gap-y-6`

export default CentralizedPoOutboundForm
