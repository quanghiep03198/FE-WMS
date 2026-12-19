import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@common/utils/cn'

const skeletonVariants = cva('rounded-md min-h-3 w-full', {
	variants: {
		variant: {
			default: 'bg-primary/10 animate-pulse',
			shimmer:
				'animate-shimmer bg-[linear-gradient(90deg,#e5e5e5,15%,#f5f5f5,85%,#e5e5e5)] bg-size-[200%_100%] will-change-[background-position] dark:bg-[linear-gradient(90deg,#171717,15%,#262626,85%,#171717)]'
		}
	},
	defaultVariants: {
		variant: 'default'
	}
})

function Skeleton({
	className,
	variant,
	...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof skeletonVariants>) {
	return <div className={cn(skeletonVariants({ variant }), className)} {...props} />
}

export { Skeleton }
