import React from 'react'
import { useTranslation } from 'react-i18next'

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@components/ui/sheet'
import type { StockFlow } from '@features/finished-goods/constants/enums'
import StockTransactionHistoryTable from './stock-transaction-history-table'

type StockTransactionHistoryProps = {
	stockFlow: StockFlow
}

const StockTransactionHistorySheet: React.FC<StockTransactionHistoryProps> = ({ stockFlow }) => {
	const { t } = useTranslation()

	return (
		<Sheet>
			<SheetTrigger className='hidden' id='stock-transaction-sheet-trigger' />
			<SheetContent
				className='@container-size data-[category=inbound]:max-w-240 max-w-3xl md:w-screen'
				data-category={stockFlow}>
				<SheetHeader>
					<SheetTitle>{t('ns_inoutbound:titles.current_stock_transaction')}</SheetTitle>
					<SheetDescription>{t('ns_inoutbound:description.current_stock_transaction')}</SheetDescription>
				</SheetHeader>
				<StockTransactionHistoryTable stockFlow={stockFlow} />
			</SheetContent>
		</Sheet>
	)
}

export default StockTransactionHistorySheet
