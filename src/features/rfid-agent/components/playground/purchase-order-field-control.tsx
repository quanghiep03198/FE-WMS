import { useDebounce } from 'ahooks'
import { omit } from 'lodash-es'
import { useMemo } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { AutoCompleteFieldControl } from '@components/forms/auto-complete'
import type { AutoCompleteFieldControlProps } from '@components/forms/auto-complete'
import { useSearchPurchaseOrderQuery } from '../../../order/hooks/use-order-request'

type PurchaseOrderFieldControlProps = Partial<
	AutoCompleteFieldControlProps<
		FieldValues,
		{
			po: string
			is_completed: boolean
		}
	>
>

const PurchaseOrderFieldControl: React.FC<PurchaseOrderFieldControlProps> = (props) => {
	const { control } = useFormContext()
	const { t } = useTranslation()
	const value = useWatch({ control, name: 'po' }) ?? ''
	const debouncedSearchTerm = useDebounce(value, { wait: 200 })
	const { data, isLoading } = useSearchPurchaseOrderQuery(debouncedSearchTerm, true, false)

	const datalist = useMemo(() => {
		return Array.isArray(data) ? data.map((item) => omit(item, ['disabled'])) : []
	}, [data])

	return (
		<AutoCompleteFieldControl
			datalist={datalist}
			label={t('ns_erp:fields.po')}
			labelField='po'
			loading={isLoading}
			name='po'
			shouldFilter={false}
			valueField='po'
			placeholder={t('ns_common:form_placeholder.fill', {
				object: t('ns_erp:fields.po'),
				defaultValue: 'Search purchase order ...'
			})}
			{...props}
		/>
	)
}

export default PurchaseOrderFieldControl
