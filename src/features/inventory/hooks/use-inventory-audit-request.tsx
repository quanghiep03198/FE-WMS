import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'

import { InventoryService } from '@features/inventory/services/inventory.service'
import useQueryParams from '@hooks/use-query-params'
import type { InventoryAuditFormValues } from '../schemas/inventory-audit.schema'
import type { BaseUpdateUpdateQuery } from '../types'

export enum InventoryAuditQueryKeys {
	INVENTORY_AUDIT = 'INVENTORY_AUDIT'
}

export const useGetInventoryAuditReport = (params: { 'month:eq': string }) => {
	return useQuery({
		queryKey: [InventoryAuditQueryKeys.INVENTORY_AUDIT, params],
		queryFn: async () => await InventoryService.getInventoryAuditReport(params),
		select: (response) => response.metadata
	})
}

export const useCheckoutInventoryAuditMutation = () => {
	const { searchParams } = useQueryParams<{ 'month:eq': string }>({ 'month:eq': format(new Date(), 'yyyy-MM') })

	return useMutation({
		meta: {
			invalidates: [[InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams]]
		},
		mutationFn: async () => {
			return await InventoryService.checkoutMonthlyInventory(searchParams['month:eq'])
		}
	})
}

export const useRollbackInventoryAuditMutation = () => {
	const { searchParams } = useQueryParams<{ 'month:eq': string }>({ 'month:eq': format(new Date(), 'yyyy-MM') })

	return useMutation({
		meta: {
			invalidates: [[InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams]]
		},
		mutationFn: async () => await InventoryService.rollbackMonthlyInventory(searchParams['month:eq'])
	})
}

export const useInventoryAuditMutation = (
	queries: Omit<BaseUpdateUpdateQuery, 'size_numcode'>,
	signal: AbortSignal
) => {
	const queryClient = useQueryClient()
	const { searchParams } = useQueryParams<{ 'month:eq': string }>({ 'month:eq': format(new Date(), 'yyyy-MM') })

	return useMutation({
		meta: {
			invalidates: [[InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams]]
		},
		mutationFn: async (payload: InventoryAuditFormValues['data']) => {
			return await InventoryService.updateInventoryAuditReport(
				signal,
				{ ...queries, year_month: searchParams['month:eq'] },
				payload
			)
		},
		onMutate: async (variable) => {
			// Cancel any outgoing refetches (so they don't overwrite our optimistic update)
			await queryClient.cancelQueries({
				queryKey: [InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams],
				exact: true
			})
			// Snapshot the previous value
			const previousData = queryClient.getQueryData([InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams])

			// Optimistically update to the new value
			queryClient.setQueryData([InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams], variable)
			return { previousData }
		},
		onError: (_error, _variable, context) => {
			queryClient.setQueryData([InventoryAuditQueryKeys.INVENTORY_AUDIT, searchParams], context!.previousData)
		}
	})
}
