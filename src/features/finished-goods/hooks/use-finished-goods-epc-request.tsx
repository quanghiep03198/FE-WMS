import type { SearchEpcParams } from '@features/finished-goods/types'
import { useMutation, useQuery } from '@tanstack/react-query'

import type { StockFlow } from '../constants/enums'
import { usePageContext } from '../contexts/finished-goods-inbound/page-context'
import { FinishedGoodsSharedService } from '../services/finished-goods-shared.service'
import { FinishedGoodsStockService } from '../services/finished-goods-stock.service'
import { useInboundMutationMeta } from './use-inbound-request'

export const useGetScanningEpcs = (
	stockFlow: StockFlow,
	params: SearchEpcParams,
	options: Pick<Parameter<typeof useQuery<ResponseBody<Array<{ epc: string }>>>>, 'enabled'>
) => {
	return useQuery({
		...options,
		queryKey: ['SCANNING_EPCS', stockFlow, params],
		queryFn: async () => await FinishedGoodsSharedService.getScanningEpcs(stockFlow, params),
		refetchOnMount: false,
		refetchOnWindowFocus: false,
		select: (response) => (Array.isArray(response.metadata) ? response.metadata : [])
	})
}

export const useResolveIneligibleRestockEpcs = () => {
	const meta = useInboundMutationMeta()
	const { selectedDevice } = usePageContext('selectedDevice')

	return useMutation({
		meta,
		mutationFn: async (manufacturingOrder: string) => {
			if (!selectedDevice) return
			return await FinishedGoodsStockService.resolveIneligibleRestockEpcs({
				inbound_device_sn: selectedDevice,
				mo_no: manufacturingOrder
			})
		}
	})
}
