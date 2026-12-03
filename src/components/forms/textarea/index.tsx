import { useId, useRef } from 'react'
import { useFormContext } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'

import { cn } from '@common/utils/cn'
import type { BaseFieldControl } from '../../../common/types/hook-form'
import { Div } from '../../customs/div'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form'
import { Textarea } from '../../ui/textarea'

export type TextareaFieldControlProps<T extends FieldValues> = BaseFieldControl<T> & React.ComponentProps<'textarea'>

export function TextareaFieldControl<T extends FieldValues>(props: TextareaFieldControlProps<T>) {
	const { control, getFieldState, getValues } = useFormContext()

	const {
		label,
		name,
		className,
		disabled,
		placeholder,
		description,
		hidden,
		ref,
		orientation,
		rows = 5,
		defaultValue = getValues(name),
		onChange,
		...restProps
	} = props
	const localRef = useRef<typeof Textarea.prototype>(null)
	const resolvedRef = (ref ?? localRef) as typeof localRef
	const id = useId()

	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem
					aria-hidden={hidden}
					aria-orientation={orientation}
					className='space-y-2 aria-hidden:hidden aria-[orientation=horizontal]:grid aria-[orientation=horizontal]:grid-cols-[1fr_2fr] aria-[orientation=horizontal]:items-start aria-[orientation=horizontal]:gap-2 aria-[orientation=horizontal]:space-y-0'>
					{label && (
						<FormLabel
							aria-orientation={orientation}
							className='text-pretty aria-[orientation=horizontal]:translate-y-3/4 aria-[orientation=horizontal]:align-middle aria-[orientation=horizontal]:leading-none'
							htmlFor={id}>
							{label}
						</FormLabel>
					)}
					<FormControl>
						<Div className='space-y-2'>
							<Textarea
								{...field}
								disabled={disabled}
								id={id}
								placeholder={placeholder}
								rows={rows}
								value={field.value}
								className={cn(
									className,
									getFieldState(name).error && 'border-destructive focus-visible:ring-0'
								)}
								ref={(e) => {
									field.ref(e)
									resolvedRef.current = e
								}}
								onChange={(e) => {
									field.onChange(e)
									if (typeof onChange === 'function') onChange(e)
								}}
								{...restProps}>
								{defaultValue}
							</Textarea>
							{description && <FormDescription>{description}</FormDescription>}
							<FormMessage />
						</Div>
					</FormControl>
				</FormItem>
			)}
		/>
	)
}

TextareaFieldControl.displayName = 'TextareaFieldControl'
