import type { Register } from '@tanstack/react-query'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { StockFlow } from '@features/finished-goods/constants/enums'
import { DeletedFinishedGoodsQueryKey } from '@features/finished-goods/hooks/use-deleted-epc-request'
import type { DeleteScannedEpcsFormValues } from '@features/finished-goods/schemas/delete-epc.schema'
import { FinishedGoodsSharedService } from '@features/finished-goods/services/finished-goods-shared.service'
import { usePageContext } from '../contexts/finished-goods-outbound/page-context'
import { FinishedGoodsStockService } from '../services/finished-goods-stock.service'
import { StockTransactionQueryKey } from './use-stock-transaction-request'

export enum FinishedGoodsOutboundQueryKeys {
	SCANNING_OUTBOUND_EPCS = 'OUTBOUND_EPC'
	// OUTBOUND_EPC_BY_SIZE = 'OUTBOUND_EPC_BY_SIZE'
}

export const useGetScanningOutboundEpcQuery = () => {
	const { currentPage } = usePageContext('currentPage')

	return useQuery({
		queryKey: [FinishedGoodsOutboundQueryKeys.SCANNING_OUTBOUND_EPCS, currentPage],
		queryFn: async () =>
			FinishedGoodsSharedService.getPaginatedScanningEpcs(StockFlow.OUTBOUND, { _page: currentPage! }),
		enabled: false,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
		select: (response) => response.metadata
	})
}

export const useDeleteEpcMutation = () => {
	const mutationMeta = useMutationMeta(
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS],
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS_SPECS]
	)

	return useMutation({
		meta: mutationMeta,
		mutationFn: async ({ rescannable, epcs }: DeleteScannedEpcsFormValues) =>
			await FinishedGoodsSharedService.deleteScanningEpcs(epcs, { rescannable: !rescannable })
	})
}

export const useDeleteScanningMoMutation = () => {
	const mutationMeta = useMutationMeta(
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS],
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS_SPECS]
	)

	return useMutation({
		meta: mutationMeta,
		mutationFn: async ({ manufacturingOrder, rescannable }: { manufacturingOrder: string; rescannable: boolean }) =>
			await FinishedGoodsSharedService.deleteScanningMo(
				StockFlow.OUTBOUND,
				manufacturingOrder,
				{},
				{ rescannable: !rescannable }
			)
	})
}

export const useStockOutMutation = () => {
	const { t } = useTranslation()

	const mutationMeta = useMutationMeta([StockTransactionQueryKey.STOCK_TRANSACTION, StockFlow.OUTBOUND])

	return useMutation({
		meta: mutationMeta,
		mutationFn: async (payload: any) => await FinishedGoodsStockService.stockOut(payload),
		onSuccess: () => toast.success(t('ns_common:notification.success'))
	})
}

const useMutationMeta = (...extendedKeys: unknown[][]): Required<Pick<Register['mutationMeta'], 'invalidates'>> => {
	const { currentPage } = usePageContext('currentPage')

	return {
		invalidates: [[FinishedGoodsOutboundQueryKeys.SCANNING_OUTBOUND_EPCS, { _page: currentPage }], ...extendedKeys]
	}
}
