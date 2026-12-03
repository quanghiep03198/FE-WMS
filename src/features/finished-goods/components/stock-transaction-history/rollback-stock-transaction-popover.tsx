import { LoaderCircle, TriangleAlert } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Button } from '@components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@components/ui/popover'
import type { StockFlow } from '@features/finished-goods/constants/enums'
import { useRollbackStockTransactionMutation } from '@features/finished-goods/hooks/use-stock-transaction-request'

const RollbackStockTransactionPopover: React.FC<{
	stockFlow: StockFlow
	transactionId: string
	reversible: boolean
}> = ({ stockFlow, transactionId, reversible }) => {
	const { t } = useTranslation()

	const { mutateAsync, isPending, isError } = useRollbackStockTransactionMutation(stockFlow)

	return (
		<Popover modal>
			<PopoverTrigger asChild>
				<Button disabled={!reversible || isPending} size='xs' variant='destructive'>
					{t('ns_common:actions.rollback')}
				</Button>
			</PopoverTrigger>

			<PopoverContent align='end' className='flex w-full max-w-sm items-start gap-6'>
				<Div className='bg-destructive/10 text-destructive flex aspect-square size-12 items-center justify-center rounded-full'>
					<TriangleAlert size={20} />
				</Div>
				<Div className='flex flex-1 flex-col gap-y-1.5'>
					<Typography className='font-medium'>{t('ns_inoutbound:titles.rollback_stock_transaction')}</Typography>
					<Typography color='muted' variant='small'>
						{t('ns_inoutbound:description.rollback_stock_transaction')}
					</Typography>
					<Button
						className='mt-3'
						disabled={!reversible || isPending}
						size='sm'
						variant='destructive'
						onClick={() => mutateAsync(transactionId)}>
						{isPending && <LoaderCircle className='animate-spin' />}
						{t(isError ? 'ns_common:actions.retry' : 'ns_common:actions.confirm')}
					</Button>
				</Div>
			</PopoverContent>
		</Popover>
	)
}

export default RollbackStockTransactionPopover
