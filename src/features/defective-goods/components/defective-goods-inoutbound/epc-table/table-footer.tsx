'use no memo'

import formatIntlNumber from '@common/utils/format-intl-number'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Button } from '@components/ui/button'
import { Separator } from '@components/ui/separator'
import { useGetCanInoutboundEpcQuery } from '@features/defective-goods/hooks/use-defective-goods-request'
import { useFilterQuery } from '@features/defective-goods/hooks/use-filter-query'
import { omit } from 'lodash-es'
import { FunnelX, LoaderCircle, RefreshCcw } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import InoutboundStrategySelect from '../inoutbound-controller/inoutbound-strategy-select'

type TableFooterProps = {
	onResetColumnFilter: () => void
}

const DataTableFooter: React.FC<TableFooterProps> = ({ onResetColumnFilter }) => {
	const { t } = useTranslation()
	const { data, isLoading, refetch } = useGetCanInoutboundEpcQuery()
	const { searchParams, removeParam } = useFilterQuery()

	const handleClearFilters = () => {
		for (const key in searchParams) {
			if (key === 'action' || key === 'take') continue
			removeParam(key)
		}
		onResetColumnFilter()
	}

	return (
		<Div
			className='bg-background sticky bottom-0 z-50 mt-auto flex h-(--row-height) items-center justify-between gap-x-1 px-4 py-2 @4xl:gap-x-2'
			role='row'>
			<Div className='@6xl:hidden'>
				<InoutboundStrategySelect />
			</Div>
			<Separator className='mx-2 h-6 w-0.5 @6xl:hidden' />
			<Button disabled={isLoading} variant='outline' onClick={() => refetch()}>
				{isLoading ? <LoaderCircle className='animate-spin' /> : <RefreshCcw />}
				{t('ns_common:actions.reload')}
			</Button>
			<Button
				disabled={Object.keys(omit(searchParams, ['action', 'take'])).length === 0}
				variant='destructive'
				onClick={handleClearFilters}>
				<FunnelX /> {t('ns_common:actions.clear_filter')}
			</Button>
			<Typography className='ml-auto text-right font-medium' role='cell'>
				{`${t('ns_common:common_fields.total')}: ${formatIntlNumber(data?.totalDocs ?? 0)}`}
			</Typography>
		</Div>
	)
}

export default DataTableFooter
