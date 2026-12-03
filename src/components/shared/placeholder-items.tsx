import React from 'react'

import { cn } from '@common/utils/cn'
import { Div } from '@components/customs/div'

const PlaceHolderItems: React.FC<React.ComponentProps<'div'>> = ({ className, ...props }) => {
	return (
		<Div {...props} className={cn('relative grid h-28 w-full place-content-center place-items-center', className)}>
			<PlaceholderItem className='absolute top-0 z-20' />
			<PlaceholderItem className='to-background absolute top-6 z-10 scale-[0.8] bg-linear-to-b from-neutral-400 to-75% dark:from-neutral-800' />
			<PlaceholderItem className='absolute top-12 z-0 scale-[0.6] bg-linear-to-b from-neutral-400/50 to-50% dark:from-neutral-800' />
		</Div>
	)
}

const PlaceholderItem: React.FC<React.ComponentProps<'div'>> = ({ className, ...props }) => {
	return (
		<Div
			className={cn(
				'bg-background grid w-full max-w-48 grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 rounded-md border p-2 shadow-md',
				className
			)}
			{...props}>
			<Div className='bg-accent col-start-1 row-span-2 aspect-square size-8 rounded' />
			<Div className='bg-accent col-start-2 row-start-1 aspect-square h-3 w-full rounded' />
			<Div className='bg-accent col-start-2 row-start-2 aspect-square h-3 w-2/3 rounded' />
		</Div>
	)
}

export default PlaceHolderItems
