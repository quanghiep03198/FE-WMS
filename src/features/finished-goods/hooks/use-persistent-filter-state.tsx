import { useSessionStorageState } from 'ahooks'
import { useMemo } from 'react'

import { ScanCapability, StockFlow } from '@features/finished-goods/constants/enums'

export type SearchFormValues = {
	limit: number
	epc: string
	shoes_style: string
	color_sn: string
	mo_no: string
	size_numcode: string
	scannable?: ScanCapability
}

export const usePersistentFilterState = (dataType: StockFlow) => {
	const persistentKey =
		dataType === StockFlow.INBOUND ? 'archivedInboundEpcSearchTerms' : 'archivedOutboundEpcSearchTerms'

	const defaultFormValues = useMemo(() => {
		const values: SearchFormValues = {
			limit: 100,
			epc: '',
			shoes_style: '',
			color_sn: '',
			mo_no: '',
			size_numcode: '',
			scannable: ScanCapability.SCANNABLE
		}

		return values
	}, [dataType])

	return useSessionStorageState<Partial<SearchFormValues>>(persistentKey, {
		listenStorageChange: true,
		defaultValue: defaultFormValues
	})
}
