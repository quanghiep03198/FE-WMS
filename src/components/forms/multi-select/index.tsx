'use no memo'

import { useId } from 'react'
import { useFormContext } from 'react-hook-form'
import type { FieldValues } from 'react-hook-form'

import type { BaseFieldControl } from '@common/types/hook-form'
import { Div } from '@components/customs/div'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@components/ui/form'
import type { MultiSelectProps } from '../../customs/multi-select'
import { MultiSelect } from '../../customs/multi-select'

export type MultipleSelectFieldControlProps<T extends FieldValues, D extends Record<string, any>> = Omit<
	BaseFieldControl<T>,
	'control'
> &
	Partial<MultiSelectProps<D>>

export function MultiSelectFieldControl<T extends FieldValues, D extends Record<string, any>>(
	props: MultipleSelectFieldControlProps<T, D>
) {
	const id = useId()
	const { control, formState, trigger } = useFormContext()
	const {
		name,
		placeholder,
		description,
		label,
		datalist,
		labelField,
		valueField,
		shouldFilter = true,
		defaultValue = [],
		orientation,
		hidden,
		classNames = {},
		onValueChange,
		onInput
	} = props

	const isInvalid = Boolean(formState.errors[name])

	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem
					aria-orientation={orientation}
					className='space-y-2 aria-hidden:hidden aria-[orientation=horizontal]:grid aria-[orientation=horizontal]:grid-cols-[1fr_2fr] aria-[orientation=horizontal]:items-start aria-[orientation=horizontal]:gap-2 aria-[orientation=horizontal]:space-y-0'>
					{label && (
						<FormLabel
							aria-hidden={hidden}
							aria-orientation={orientation}
							className='text-pretty aria-[orientation=horizontal]:translate-y-3/4 aria-[orientation=horizontal]:align-middle aria-[orientation=horizontal]:leading-none'
							htmlFor={id}>
							{label}
						</FormLabel>
					)}
					<FormControl>
						<Div className='space-y-2'>
							<MultiSelect
								{...props}
								aria-invalid={isInvalid}
								classNames={{ ...classNames, placeholder: 'font-normal', popoverTrigger: 'shadow-xs' }}
								datalist={datalist!}
								defaultValue={defaultValue}
								id={id}
								labelField={labelField!}
								placeholder={placeholder}
								shouldFilter={shouldFilter}
								value={field.value}
								valueField={valueField!}
								onInput={(value) => {
									if (typeof onInput === 'function') onInput(value)
								}}
								onValueChange={(value) => {
									field.onChange(value)
									if (typeof onValueChange === 'function') onValueChange(value)
									if (formState.isSubmitted) trigger(name)
								}}
							/>
							<FormDescription>{description}</FormDescription>
							<FormMessage />
						</Div>
					</FormControl>
				</FormItem>
			)}
		/>
	)
}
