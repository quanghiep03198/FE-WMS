import type { Register } from '@tanstack/react-query'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

import { RequestHeaders } from '@common/constants/enums'
import type { DeleteScannedEpcsFormValues } from '@features/finished-goods/schemas/delete-epc.schema'
import { FinishedGoodsStockService } from '@features/finished-goods/services/finished-goods-stock.service'
import type { FinishedGoodsEpcStatus } from '../constants/enums'
import { FinishedGoodsStockAction, StockFlow } from '../constants/enums'
import { DEFAULT_PROPS, usePageContext } from '../contexts/finished-goods-inbound/page-context'
import type { StockBalancesPayload } from '../schemas/inoutbound.schema'
import { FinishedGoodsSharedService } from '../services/finished-goods-shared.service'
import { DeletedFinishedGoodsQueryKey } from './use-deleted-epc-request'
import { StockTransactionQueryKey } from './use-stock-transaction-request'

// * API Query Keys
export enum FinishedGoodsInboundQueryKeys {
	SCANNING_INBOUND_EPCS = 'SCANNING_INBOUND_EPCS',
	SCANNING_INBOUND_MO = 'SCANNING_INBOUND_MO'
}

export type FetchEpcQueryKey = [typeof FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_EPCS, number, string]

export const useGetScanningInboundEpcQuery = () => {
	const { selectedDevice, currentPage, selectedOrder, selectedOrderStatus, scanningStatus } = usePageContext(
		'selectedDevice',
		'selectedOrder',
		'selectedOrderStatus',
		'scanningStatus',
		'currentPage'
	)

	const params = {
		_page: currentPage,
		'mo_no:eq': selectedOrder
	}

	if (selectedOrderStatus) params['previous_status:eq'] = selectedOrderStatus

	return useQuery({
		queryKey: [FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_EPCS, selectedDevice, params],
		queryFn: async () => {
			return await FinishedGoodsSharedService.getPaginatedScanningEpcs(StockFlow.INBOUND, params, selectedDevice!)
		},
		enabled: scanningStatus === 'disconnected',
		refetchOnMount: false,
		refetchOnWindowFocus: false,
		placeholderData: keepPreviousData,
		select: (response) => response.metadata
	})
}

export const useGetScanningInboundMoQuery = () => {
	const queryClient = useQueryClient()
	const { scanningStatus, selectedDevice } = usePageContext('scanningStatus', 'selectedDevice')

	useEffect(() => {
		if (typeof scanningStatus === 'undefined') {
			queryClient.removeQueries({ queryKey: [FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_MO] })
		}
	}, [scanningStatus])

	return useQuery({
		queryKey: [FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_MO, selectedDevice],
		queryFn: async () => await FinishedGoodsSharedService.getScanningMos(StockFlow.INBOUND, selectedDevice!),
		enabled: scanningStatus === 'disconnected' && !!selectedDevice,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
		select: (response) => response.metadata
	})
}

export const useDeleteEpcMutation = () => {
	const { setSelectedOrder, setCurrentPage } = usePageContext('setSelectedOrder', 'setCurrentPage')

	const mutationMeta = useInboundMutationMeta()

	mutationMeta.invalidates.push(
		['SCANNING_EPCS', StockFlow.INBOUND],
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS],
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS_SPECS]
	)

	return useMutation({
		meta: mutationMeta,
		mutationFn: async ({ rescannable, epcs }: DeleteScannedEpcsFormValues) =>
			await FinishedGoodsSharedService.deleteScanningEpcs(epcs, { rescannable: !rescannable }),
		onSuccess: () => {
			setCurrentPage(null)
			setSelectedOrder(DEFAULT_PROPS.selectedOrder)
		}
	})
}

export const useDeleteScanningMoMutation = () => {
	const { selectedDevice, setSelectedOrder, setCurrentPage } = usePageContext(
		'selectedDevice',
		'setSelectedOrder',
		'setCurrentPage'
	)

	const mutationMeta = useInboundMutationMeta(
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS],
		[DeletedFinishedGoodsQueryKey.DELETED_EPCS_SPECS]
	)

	return useMutation({
		meta: mutationMeta,
		mutationFn: async ({
			manufacturingOrder,
			rescannable,
			previousStatus
		}: {
			manufacturingOrder: string
			rescannable?: boolean
			previousStatus?: Nullish<FinishedGoodsEpcStatus>
		}) =>
			await FinishedGoodsSharedService.deleteScanningMo(
				StockFlow.INBOUND,
				manufacturingOrder,
				{ [RequestHeaders.RFID_READER_ID]: selectedDevice! },
				{
					rescannable: !rescannable,
					previous_status: previousStatus
				}
			),
		onSuccess: () => {
			setCurrentPage(null)
			setSelectedOrder(DEFAULT_PROPS.selectedOrder)
		}
	})
}

export const useUpdateStockVariationMutation = () => {
	const { setSelectedOrder, setCurrentPage } = usePageContext(
		'selectedDevice',
		'currentPage',
		'selectedOrder',
		'setSelectedOrder',
		'setCurrentPage'
	)

	const mutationMeta = useInboundMutationMeta([StockTransactionQueryKey.STOCK_TRANSACTION, StockFlow.INBOUND])

	const handler = {
		[FinishedGoodsStockAction.STOCK_IN]: FinishedGoodsStockService.stockIn,
		[FinishedGoodsStockAction.STOCK_OUT]: FinishedGoodsStockService.recallFromStock
	}

	return useMutation({
		meta: mutationMeta,
		mutationFn: async (payload: StockBalancesPayload) => {
			const mutationFn = handler[payload.action]
			if (typeof mutationFn === 'function') return mutationFn(payload)
		},
		onSuccess: () => {
			setCurrentPage(null)
			setSelectedOrder(DEFAULT_PROPS.selectedOrder)
		}
	})
}

export const useInboundMutationMeta = (
	...extendedKeys: unknown[][]
): Required<Pick<Register['mutationMeta'], 'invalidates'>> => {
	const { selectedDevice, currentPage, selectedOrder } = usePageContext(
		'selectedDevice',
		'currentPage',
		'selectedOrder'
	)

	const params = {
		_page: currentPage,
		'mo_no:eq': selectedOrder
	}

	return {
		invalidates: [
			[FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_EPCS, selectedDevice, params],
			[FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_MO, selectedDevice],
			...extendedKeys
		]
	}
}
