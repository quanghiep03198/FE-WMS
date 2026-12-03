import { omit } from 'lodash-es'
import React from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { SelectFieldControl } from '@components/forms/select'
import type { SelectFieldControlProps } from '@components/forms/select'
import { DefectiveCategory } from '../../../constants/enums'
import { useDefectiveCategoryList } from '../../../hooks/use-defective-category-list'
import type { DefectiveGoodsCombinationFormValues } from '../../../schemas/defective-goods.schema'

type CategoryFieldControlProps = Partial<
	SelectFieldControlProps<DefectiveGoodsCombinationFormValues, Record<'label' | 'value', string>>
>

const CategoryFieldControl: React.FC<CategoryFieldControlProps> = ({ disabled, ...props }) => {
	const { t } = useTranslation()
	const { reset, getValues } = useFormContext<DefectiveGoodsCombinationFormValues>()
	const defectiveCategoryList = useDefectiveCategoryList()

	return (
		<SelectFieldControl
			{...props}
			datalist={defectiveCategoryList}
			disabled={disabled}
			label={t('ns_erp:fields.category')}
			labelField='label'
			name='defective_category'
			valueField='value'
			onValueChange={(value) => {
				if (value === DefectiveCategory.RESEARCH_DEVELOPMENT) {
					reset(omit(getValues(), ['po', 'mo_no']))
				}
			}}
		/>
	)
}

export default CategoryFieldControl
