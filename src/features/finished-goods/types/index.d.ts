import type { IDepartment } from '@features/department/types'
import type { IStorageLocation } from '@features/warehouse/types'
import type { StockFlow } from '../constants/enums'

export interface IElectronicProductCode {
	epc: string
	mo_no: string
	previous_status: Nullish<'instock' | 'recalled' | 'shipped_out' | 'scanning'>
	factory_shoes_style?: string
	color_sn?: string
	size_numcode?: string
	factory_code_produce?: string
	station_no?: string
	scannable?: boolean
}

export type OrderItem = {
	mo_no: string
	color_sn: string
	factory_shoes_style: string
	factory_code_produce: string
	previous_status: Nullish<FinishedGoodsEpcStatus>
	sizes: Array<{
		size_numcode: string
		count: number
	}>
}

export type RFIDStreamEventData = {
	epcs: Pagination<IElectronicProductCode>
	orders: Array<OrderItem>
	has_invalid?: boolean
}

export type FinishedGoodsStockFlow = 'inbound' | 'outbound'

export type SearchEpcParams = {
	'mo_no:eq': string
	'size_numcode:eq': string
}

export type SearchCustOrderParams = Partial<{
	'mo_no:eq': string
	'color_sn:eq': string
	'factory_shoes_style:eq': string
	q: string
}>

export type ScanningStatus = 'connecting' | 'connected' | 'disconnected' | undefined

export type FilterDeletedEpcParams = {
	_page: number
	_limit: number
	q: string
	'shoes_style:eq': string
	'color_sn:eq': string
	'mo_no:eq': string
	'size_numcode:eq': string
	'scanned:eq'?: boolean
	'scannable:eq'?: boolean
}
export interface IArchivedFilterFeature {
	factory_shoes_style: string
	colorways: Array<{
		color_sn: string
		batches: Array<{
			mo_no: string
			sizes: Array<string>
		}>
	}>
}

export type StockTransactionType = 'stock_in' | 'recall' | 'stock_out'

export type StockTxType = 'stock_in' | 'recall'
export type ShippingTxType = 'stock_out'

export interface IStockTransaction<T extends StockFlow> {
	id: string
	mo_no: string
	po: T extends Extract<StockFlow, 'outbound'> ? string : never
	qty: number
	assembly_line?: IDepartment
	storage_location?: IStorageLocation
	reversible: boolean
	voided: boolean
	tx_at: string
	tx_type: T extends Extract<StockFlow, 'outbound'> ? ShippingTxType : T extends 'inbound' ? StockTxType : never
	changes: T extends Extract<StockFlow, 'outbound'>
		? Array<{ mo_no: string; size_ledger: Record<string, ISizeLedgerFluctuation> }>
		: Record<string, ISizeLedgerFluctuation>
}
