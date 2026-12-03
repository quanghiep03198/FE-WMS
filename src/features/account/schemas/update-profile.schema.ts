import { email, object, string } from 'zod'
import type { Infer } from 'zod'

export const updateProfileFormValues = object({
	display_name: string({ error: 'ns_validation:required' }).optional(),
	email: email({ error: 'ns_validation:required' }).nullish(),
	employee_code: string().nullish()
})

export type UpdateProfileFormValues = Infer<typeof updateProfileFormValues>
