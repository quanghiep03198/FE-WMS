import { useMutation, useQuery } from '@tanstack/react-query'

import type { StockFlow } from '../constants/enums'
import { FinishedGoodsStockService } from '../services/finished-goods-stock.service'

export enum StockTransactionQueryKey {
	STOCK_TRANSACTION = 'STOCK_TRANSACTION'
}

export const useGetCurrentStockTransactionQuery = (stockFlow: StockFlow) => {
	return useQuery({
		queryKey: [StockTransactionQueryKey.STOCK_TRANSACTION, stockFlow],
		queryFn: async () => await FinishedGoodsStockService.getCurrentStockTransaction(stockFlow),
		staleTime: 10 * 1000,
		select: (response) => response.metadata
	})
}

export const useRollbackStockTransactionMutation = (stockFlow: StockFlow) => {
	return useMutation({
		meta: { invalidates: [[StockTransactionQueryKey.STOCK_TRANSACTION, stockFlow]] },
		mutationFn: async (transactionId: string) =>
			await FinishedGoodsStockService.rollbackStockTx(stockFlow, transactionId)
	})
}
