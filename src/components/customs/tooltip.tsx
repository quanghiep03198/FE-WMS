import React from 'react'

import { cn } from '@common/utils/cn'
import { TooltipContent, TooltipProvider, TooltipTrigger, Tooltip as TooltipWrapper } from '../ui/tooltip'

export type TooltipProps = {
	message: string
	disabled?: boolean
	triggerProps?: Partial<React.ComponentProps<typeof TooltipTrigger>>
	providerProps?: Partial<React.ComponentProps<typeof TooltipProvider>>
	contentProps?: Partial<React.ComponentProps<typeof TooltipContent>>
} & React.PropsWithChildren

export const Tooltip = ({
	children,
	message,
	disabled = false,
	triggerProps = { type: 'button', asChild: false },
	providerProps = { delayDuration: 0 },
	contentProps = { side: 'top' }
}: TooltipProps) => {
	if (disabled) return children

	return (
		<TooltipProvider {...providerProps}>
			<TooltipWrapper>
				<TooltipTrigger {...triggerProps}>{children}</TooltipTrigger>
				<TooltipContent
					{...contentProps}
					className={cn(
						'aria-invalid:bg-destructive aria-invalid:text-destructive-foreground z-50 whitespace-nowrap',
						contentProps.className
					)}>
					{message}
				</TooltipContent>
			</TooltipWrapper>
		</TooltipProvider>
	)
}
