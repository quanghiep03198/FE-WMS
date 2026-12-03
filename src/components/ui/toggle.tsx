import * as TogglePrimitive from '@radix-ui/react-toggle'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@common/utils/cn'

const toggleVariants = cva(
	'inline-flex has-[svg]:gap-x-2 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground',
	{
		variants: {
			variant: {
				default: 'bg-transparent',
				outline: 'border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground'
			},
			size: {
				default: 'h-9 px-3',
				icon: 'size-9',
				sm: 'h-8 px-2 text-xs',
				lg: 'h-10 px-3'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default'
		}
	}
)

const Toggle: React.FC<React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>> = ({
	className,
	variant,
	size,
	...props
}) => <TogglePrimitive.Root className={cn(toggleVariants({ variant, size, className }))} {...props} />

Toggle.displayName = TogglePrimitive.Root.displayName

export { Toggle, toggleVariants }
