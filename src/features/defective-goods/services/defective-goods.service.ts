// import { CreateDefectiveGoodsFormValues } from '@/app/(features)/_layout.b-grade-goods-inbound/-schemas/defective-goods.schema'
import axiosInstance from '@configs/axios.config'
import type {
	DefectiveGoodsInboundFormValues,
	DefectiveGoodsOutboundFormValues
} from '@features/defective-goods/schemas/defective-goods-inoutbound.schema'
import type {
	CreateDefectiveGoodsFormValues,
	DefectiveGoodQueryParams,
	UpdateDefectiveGoodsFormValues
} from '@features/defective-goods/schemas/defective-goods.schema'
import { omitBy } from 'lodash-es'

import type {
	IDefectiveGoods,
	IDefectiveGoodsInboundReport,
	IDefectiveGoodsInventory,
	IDefectiveGoodsOutboundReport
} from '../types'

/**
 * @classdesc Service for managing defective goods operations.
 */
export class DefectiveGoodsService {
	static async getDefectiveGoods(params: Partial<DefectiveGoodQueryParams>) {
		return await axiosInstance.get<void, ResponseBody<Pagination<IDefectiveGoods>>>('/defective-goods', {
			params
		})
	}

	static async getCanInoutboundEpc({ action, ...params }: Partial<IDefectiveGoods> & { take?: number }) {
		const filterQueries = omitBy(params, (value) => value === undefined || value === null || value === '')
		return await axiosInstance.get<
			void,
			ResponseBody<Pagination<IDefectiveGoods> & Record<'prevCursor' | 'nextCursor', string>>
		>(`/defective-goods/inoutbound-epcs/${action}`, {
			params: filterQueries
		})
	}

	static async getDefectiveGoodsInventory() {
		return await axiosInstance.get<void, ResponseBody<IDefectiveGoodsInventory[]>>('/defective-goods/inventory')
	}

	static async createDefectiveGoods(payload: CreateDefectiveGoodsFormValues) {
		return await axiosInstance.post<unknown, ResponseBody<unknown>, CreateDefectiveGoodsFormValues>(
			'/defective-goods/create',
			payload
		)
	}

	static async updateDefectiveGoods(id: string, payload: UpdateDefectiveGoodsFormValues) {
		return await axiosInstance.patch(`/defective-goods/update/${id}`, payload)
	}

	static async deleteDefectiveGoods(id: string) {
		return await axiosInstance.delete<void, ResponseBody<unknown>>(`/defective-goods/delete/${id}`)
	}

	static async deleteManyDefectiveGoods(
		payload: { including_ids: string[] | 'all'; excluding_ids: string[] } & DefectiveGoodQueryParams
	) {
		return await axiosInstance.post<
			unknown,
			ResponseBody<unknown>,
			{ including_ids: string[] | 'all'; excluding_ids: string[] } & DefectiveGoodQueryParams
		>(`/defective-goods/delete`, payload)
	}

	static async stockIn(
		payload: DefectiveGoodsInboundFormValues,
		params: Partial<IDefectiveGoods> & { take?: number } = {}
	) {
		return await axiosInstance.patch<DefectiveGoodsInboundFormValues, ResponseBody<unknown>>(
			'/defective-goods/inbound',
			payload,
			{ params }
		)
	}

	static async getInboundReport(params: { 'date:eq': string }) {
		return await axiosInstance.get<void, ResponseBody<IDefectiveGoodsInboundReport[]>>(
			'/defective-goods/daily-inbound',
			{ params }
		)
	}

	static async getOutboundReport(params: { 'date:eq': string }) {
		return await axiosInstance.get<void, ResponseBody<IDefectiveGoodsOutboundReport[]>>(
			'/defective-goods/daily-outbound',
			{ params }
		)
	}

	static async downloadInboundReport(filter: { 'date:eq': string }) {
		return await axiosInstance.get<void, Blob>(`/defective-goods/export-daily-inbound`, {
			params: filter,
			responseType: 'blob'
		})
	}

	static async downloadOutboundReport(filter: { 'date:eq': string }) {
		return await axiosInstance.get<void, Blob>(`/defective-goods/export-daily-outbound`, {
			params: filter,
			responseType: 'blob'
		})
	}

	static async stockOut(
		payload: DefectiveGoodsOutboundFormValues,
		params: Partial<IDefectiveGoods> & { take?: number } = {}
	) {
		return await axiosInstance.patch<DefectiveGoodsOutboundFormValues, ResponseBody<unknown>>(
			'/defective-goods/outbound',
			payload,
			{ params }
		)
	}

	static async downloadDefectiveGoodsInventoryReport() {
		return await axiosInstance.get<void, Blob>('/defective-goods/export-inventory-report', {
			responseType: 'blob'
		})
	}
}
