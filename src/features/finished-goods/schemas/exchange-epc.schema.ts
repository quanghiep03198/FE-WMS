import type { Infer } from 'zod'
import { enum as enumeric, number, object, string } from 'zod'

import { FinishedGoodsEpcStatus } from '../constants/enums'

// const currentYear = new Date().getFullYear() - 1911
// const validYears = [currentYear - 1, currentYear, currentYear + 1].map((year) => year.toString().padStart(3, '0'))

export enum FactoryCodeOrderRef {
	VA1 = 'A',
	VB1 = 'B',
	VB2 = 'C',
	CA1 = 'D'
}

export const exchangeEpcSchema = object({
	mo_no: string().nonempty({ message: 'ns_validation:required' }),
	previous_status: enumeric(FinishedGoodsEpcStatus).nullish(),
	mo_no_actual: string().nonempty({ message: 'ns_validation:required' }),
	size_numcode: string().nonempty({ message: 'ns_validation:required' }),
	quantity: number()
		.positive()
		.transform((value) => Number(value)),
	scanned_quantity: number()
		.positive()
		.default(0)
		.transform((value) => Number(value))
}).superRefine((values, ctx) => {
	if (values.quantity > values.scanned_quantity) {
		ctx.addIssue({
			code: 'custom',
			message: 'ns_validation:invalid_value',
			path: ['quantity']
		})
	}
})

export const exchangeOrderSchema = object({
	mo_no: string().nonempty({ message: 'ns_validation:required' }),
	mo_no_actual: string().trim().nonempty({ message: 'ns_validation:required' }),
	previous_status: enumeric(FinishedGoodsEpcStatus).nullish(),
	factory_shoes_style: string().nonempty({ message: 'ns_validation:required' }),
	color_sn: string().nonempty({ message: 'ns_validation:required' })
})

export type ExchangeEpcFormValue = Infer<typeof exchangeEpcSchema>
export type ExchangeOrderFormValue = Infer<typeof exchangeOrderSchema>
export type ExchangeEpcPayload = Omit<ExchangeEpcFormValue, 'count' | 'exchange_all'>
