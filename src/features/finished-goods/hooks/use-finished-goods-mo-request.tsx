import { useMutation } from '@tanstack/react-query'

import { DEFAULT_PROPS, usePageContext } from '../contexts/finished-goods-inbound/page-context'
import type { ExchangeEpcPayload, ExchangeOrderFormValue } from '../schemas/exchange-epc.schema'
import { FinishedGoodsMoService } from '../services/finished-goods-mo.service'
import { FinishedGoodsInboundQueryKeys } from './use-inbound-request'

export const useExchangeEpcMutation = () => {
	const { selectedDevice, currentPage, selectedOrder, setSelectedOrder, setCurrentPage } = usePageContext(
		'selectedDevice',
		'currentPage',
		'selectedOrder',
		'setSelectedOrder',
		'setCurrentPage'
	)

	const params = {
		_page: currentPage,
		'mo_no:eq': selectedOrder
	}

	return useMutation({
		meta: {
			invalidates: [
				[FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_MO, selectedDevice],
				[FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_EPCS, selectedDevice, params]
			]
		},
		mutationFn: async (payload: ExchangeOrderFormValue) =>
			await FinishedGoodsMoService.exchangeManufacturingOrder(selectedDevice!, payload),
		onSuccess: () => {
			setCurrentPage(null)
			setSelectedOrder(DEFAULT_PROPS.selectedOrder)
		}
	})
}

export const useUpsertEpcsMatchMutation = () => {
	const { selectedDevice, currentPage, selectedOrder, setSelectedOrder, setCurrentPage } = usePageContext(
		'selectedDevice',
		'currentPage',
		'selectedOrder',
		'setSelectedOrder',
		'setCurrentPage'
	)

	const params = {
		_page: currentPage,
		'mo_no:eq': selectedOrder
	}

	return useMutation({
		meta: {
			invalidates: [
				[FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_MO, selectedDevice],
				[FinishedGoodsInboundQueryKeys.SCANNING_INBOUND_EPCS, selectedDevice, params]
			]
		},
		mutationFn: async (payload: ExchangeEpcPayload) =>
			await FinishedGoodsMoService.upsertEpcsMatch(selectedDevice!, payload),
		onSuccess: () => {
			setCurrentPage(null)
			setSelectedOrder(DEFAULT_PROPS.selectedOrder)
		}
	})
}
