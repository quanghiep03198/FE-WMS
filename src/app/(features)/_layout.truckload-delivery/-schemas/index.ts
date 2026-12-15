import { isNil } from 'lodash-es'
import {
	any,
	array,
	boolean,
	coerce,
	date,
	enum as enumeration,
	number,
	object,
	string,
	type infer as Infer
} from 'zod'
import { ZodIssueCode } from 'zod/v3'

// BIC container code pattern: 3 letters (owner code), 1 letter (equipment category), 6 digits (serial), 1 digit (check)
const BIC_CONTAINER_PATTERN = /^[A-Z]{4}\d{7}$/
const ALPHANUMERIC_PATTERN = /^[A-Za-z0-9]+$/

export const createDeliverySchema = object({
	license_plate: string({ error: 'ns_validation:required' })
		.trim()
		// .regex(ALPHANUMERIC_PATTERN, { message: 'ns_validation:invalid_value' })
		.transform((value) => value.toUpperCase())
		.nullish(),
	container_number: string({ error: 'ns_validation:required' })
		.trim()
		.regex(BIC_CONTAINER_PATTERN, { message: 'ns_validation:invalid_value' }) // ? Should follow BIC format
		.nullish(),
	seal_number: string({ error: 'ns_validation:required' }).trim().nullish(),
	outbound_purchase_orders: array(
		object({
			po: string({ message: 'ns_validation:required' }).trim().nonempty({ message: 'ns_validation:required' }),
			outbound_qty: number({ message: 'ns_validation:required' }).int().positive(),
			max_outbound_qty: any()
				.nullish()
				.refine((value) => {
					if (value === null || value === undefined) return true
					return !Number.isNaN(+value)
				})
				.default(Infinity)
		})
	)
}).superRefine((values, context) => {
	values.outbound_purchase_orders.forEach((item, index) => {
		if (item.outbound_qty > item.max_outbound_qty)
			context.addIssue({
				code: 'too_big',
				message: 'ns_validation:invalid_value',
				maximum: item.max_outbound_qty,
				type: 'number',
				origin: 'number',
				inclusive: true,
				path: [`outbound_purchase_orders.${index}.outbound_qty`]
			})
		if (values.outbound_purchase_orders.findIndex((otherItem) => otherItem.po === item.po) !== index)
			context.addIssue({
				code: 'custom',
				message: 'Do not select the same PO',
				fatal: true,
				path: [`outbound_purchase_orders.${index}.po`]
			})
	})
})

export const updateContainerConditionSchema = object({
	punctured_container: boolean().optional(),
	smelling_container: boolean().optional(),
	moist_container: boolean().optional()
})

export const updateDispatchOrderSchema = object({
	dispatch_order: string({ error: 'ns_validation:required' }).trim().nonempty({ error: 'ns_validation:required' }),
	license_plate: string({ error: 'ns_validation:required' })
		.trim()
		// .regex(ALPHANUMERIC_PATTERN, { message: 'ns_validation:invalid_value' })
		.nullish()
		.transform((value) => (isNil(value) ? null : value.toUpperCase())),
	container_number: string({ error: 'ns_validation:required' })
		.trim()
		.regex(BIC_CONTAINER_PATTERN, { message: 'ns_validation:invalid_value' })
		.nullish()
		.transform((value) => (isNil(value) ? null : value.toUpperCase())),
	factory_entrance_time: object({
		date: date({ error: 'ns_validation:invalid_value' }).nullish(),
		time: string({ error: 'ns_validation:invalid_value' }).nullish()
	}).optional(),
	seal_number: string({ error: 'ns_validation:required' })
		.trim()
		.nullish()
		.transform((value) => (isNil(value) ? null : value.toUpperCase())),
	punctured_container: boolean().optional(),
	smelling_container: boolean().optional(),
	moist_container: boolean().optional(),
	remark: string().trim().max(255, { error: 'ns_validation:too_long' }).nullish()
}).superRefine((values, ctx) => {
	if (
		(values.factory_entrance_time.date && !values.factory_entrance_time.time) ||
		(!values.factory_entrance_time.date && values.factory_entrance_time.time)
	) {
		ctx.addIssue({
			code: ZodIssueCode.custom,
			path: ['factory_entrance_time', 'date'],
			message: 'ns_validation:required'
		})
	}
})

export const upsertPurchaseOrdersSchema = object({
	dispatch_order: string({ error: 'ns_validation:required' }).trim().nonempty({ error: 'ns_validation:required' }),
	outbound_purchase_orders: array(
		object({
			id: number().or(string()).default(null),
			keyid: number().or(string()).nullish(),
			po: string({ message: 'ns_validation:required' }).trim().nonempty({ message: 'ns_validation:required' }),
			outbound_qty: number({ message: 'ns_validation:required' }).int().positive(),
			max_outbound_qty: any()
				.nullish()
				.refine((value) => {
					if (value === null || value === undefined) return true
					return !Number.isNaN(+value)
				})
				.default(Infinity)
				.transform((value) => (isNil(value) ? Infinity : +value))
		})
	)
}).superRefine((values, context) => {
	values.outbound_purchase_orders.forEach((item, index) => {
		if (item.outbound_qty > item.max_outbound_qty)
			context.addIssue({
				code: 'too_big',
				message: 'ns_validation:invalid_value',
				maximum: item.max_outbound_qty,
				type: 'number',
				origin: 'number',
				inclusive: true,
				path: [`outbound_purchase_orders.${index}.outbound_qty`]
			})
		if (values.outbound_purchase_orders.findIndex((otherItem) => otherItem.po === item.po) !== index)
			context.addIssue({
				code: 'custom',
				message: 'Do not select the same PO',
				fatal: true,
				path: [`outbound_purchase_orders.${index}.po`]
			})
	})
})

export const truckloadDeliveryFilterSchema = object({
	where: array(
		object({
			column: enumeration([
				'approval_status',
				'license_plate',
				'container_number',
				'seal_number',
				'po',
				'created_at',
				'factory_entrance_time',
				'container_sealing_time',
				'factory_departure_time',
				'actual_departure_time'
			]).nullish(),
			operator: enumeration([
				'like:%@value%',
				'=:@value',
				'like:@value%',
				'like:%@value',
				'between:@value1,@value2'
			]).nullish(),
			value: string()
				.or(coerce.date())
				.or(object({ from: coerce.date(), to: coerce.date() }))
				.nullish()
		})
	).superRefine((values, ctx) => {
		values.forEach((item, index) => {
			if (item.column && (!item.value || !item.operator))
				ctx.addIssue({
					code: 'custom',
					message: 'ns_validation:required',
					path: [`where.${index}.value`, `where.${index}.operator`]
				})
		})
	})
}).default({
	where: [
		{ column: null, operator: '=:@value', value: null },
		{ column: null, operator: 'like:%@value%', value: '' },
		{ column: null, operator: 'like:%@value%', value: '' },
		{ column: null, operator: 'like:%@value%', value: '' },
		{ column: null, operator: 'between:@value1,@value2', value: null },
		{ column: null, operator: 'between:@value1,@value2', value: null },
		{ column: null, operator: 'between:@value1,@value2', value: null },
		{ column: null, operator: 'between:@value1,@value2', value: null }
	]
})

export type CreateDeliveryFormValues = Infer<typeof createDeliverySchema>
export type UpsertPurchaseOrdersFormValues = Infer<typeof upsertPurchaseOrdersSchema>
export type UpdateContainerConditionFormValues = Infer<typeof updateContainerConditionSchema>
export type UpdateDispatchOrderFormValues = Infer<typeof updateDispatchOrderSchema> &
	Partial<UpdateContainerConditionFormValues>
export type TruckloadDeliveryFilterFormValues = Infer<typeof truckloadDeliveryFilterSchema>
export type FilterOperator = TruckloadDeliveryFilterFormValues['where'][number]['operator']
export type FilterColumn = TruckloadDeliveryFilterFormValues['where'][number]['column']
export type FilterValue = TruckloadDeliveryFilterFormValues['where'][number]['value']
