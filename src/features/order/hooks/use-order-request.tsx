import { useQuery } from '@tanstack/react-query'

import { OrderService } from '@features/order/services/order.service'

export enum OrderQueryKeys {
	SEARCH_MANUFACTURING_ORDER = 'SEARCH_MANUFACTURING_ORDER',
	SEARCH_PURCHASE_ORDER = 'SEARCH_PURCHASE_ORDER',
	PURCHASE_ORDER = 'PURCHASE_ORDER',
	MANUFACTURING_ORDER = 'MANUFACTURING_ORDER',
	RAW_MANUFACTURING_ORDER = 'RAW_MANUFACTURING_ORDER'
}

export const useSearchManufacturingOrderQuery = (
	searchTerm: Nullish<string>,
	shouldFetch = true,
	similarTo: Nullish<{ targetMo: string; sizeNumber?: string }> = undefined
) => {
	return useQuery({
		queryKey: !similarTo
			? [OrderQueryKeys.SEARCH_MANUFACTURING_ORDER, searchTerm]
			: [OrderQueryKeys.SEARCH_MANUFACTURING_ORDER, { searchTerm, ...similarTo }],
		queryFn: async () =>
			await OrderService.searchManufacturingOrder({
				q: searchTerm,
				...(similarTo && { 'mo_no:eq': similarTo.targetMo, 'size_numcode:eq': similarTo.sizeNumber })
			}),
		enabled: typeof searchTerm === 'string' && shouldFetch,
		select: (response) => {
			if (!Array.isArray(response.metadata)) return []
			return response.metadata
		}
	})
}

export const useSearchPurchaseOrderQuery = (
	searchTerm: Nullish<string>,
	shouldFetch = true,
	shouldFilterAllBrands = false
) => {
	return useQuery({
		queryKey: [OrderQueryKeys.SEARCH_PURCHASE_ORDER, searchTerm, shouldFilterAllBrands],
		queryFn: async () =>
			await OrderService.searchPurchaseOrder({
				q: searchTerm,
				filter_all_brands: shouldFilterAllBrands
			}),
		enabled: typeof searchTerm === 'string' && shouldFetch,
		select: (response) => {
			if (!Array.isArray(response.metadata)) return []
			return response.metadata.map((item) => ({ ...item, disabled: Boolean(item?.is_completed) }))
		}
	})
}

export const useGetManufacturingOrderQuery = (manufacturingOrder: Nullish<string>) => {
	return useQuery({
		queryKey: [OrderQueryKeys.MANUFACTURING_ORDER, manufacturingOrder],
		queryFn: async () => await OrderService.getOneManufacturingOrder(manufacturingOrder!),
		enabled: !!manufacturingOrder,
		refetchOnMount: true,
		select: (response) => response.metadata
	})
}

export const useGetRawManufacturingOrderQuery = (manufacturingOrder: Nullish<string>) => {
	return useQuery({
		queryKey: [OrderQueryKeys.RAW_MANUFACTURING_ORDER, manufacturingOrder],
		queryFn: async () => await OrderService.getOneRawManufacturingOrder(manufacturingOrder!),
		enabled: !!manufacturingOrder,
		refetchOnMount: true,
		select: (response) => response.metadata
	})
}
