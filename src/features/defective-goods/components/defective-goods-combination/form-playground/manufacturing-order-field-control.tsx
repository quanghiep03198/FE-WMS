import { useDebounce } from 'ahooks'
import { capitalize } from 'lodash-es'
import React from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { AutoCompleteFieldControl } from '@components/forms/auto-complete'
import type { AutoCompleteFieldControlProps } from '@components/forms/auto-complete'
import { useSearchManufacturingOrderQuery } from '@features/order/hooks/use-order-request'

type ManufacturingOrderFieldControlProps = Partial<AutoCompleteFieldControlProps<FieldValues, Record<'mo_no', string>>>

const ManufacturingOrderFieldControl: React.FC<ManufacturingOrderFieldControlProps> = (props) => {
	const { control } = useFormContext()
	const { t } = useTranslation()
	const value = useWatch({ control, name: 'mo_no' })
	const debouncedSearchTerm = useDebounce(value, { wait: 200 })
	const { data, isLoading } = useSearchManufacturingOrderQuery(debouncedSearchTerm ?? '')

	return (
		<AutoCompleteFieldControl
			datalist={data ?? []}
			label={t('ns_erp:fields.mo_no')}
			labelField='mo_no'
			loading={isLoading}
			name='mo_no'
			shouldFilter={false}
			valueField='mo_no'
			placeholder={capitalize(
				t('ns_common:form_placeholder.fill', {
					object: t('ns_erp:fields.mo_no'),
					defaultValue: 'Search purchase command number ...'
				})
			)}
			{...props}
		/>
	)
}

export default ManufacturingOrderFieldControl
