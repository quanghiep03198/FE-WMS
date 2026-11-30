import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as uuid } from 'uuid'

import { HoverCard, HoverCardContent, HoverCardTrigger } from '../ui/hover-card'
import { Div } from './div'
import { Typography } from './typography'

type EllipsisListProps<T> = {
	threshhold: number
	data: Array<T>
	template: React.FC<{ data: T }>
}

export default function EllipsisList<T>({ threshhold, data, template: ListItemTemplate }: EllipsisListProps<T>) {
	const { t } = useTranslation()
	const visibleData = data.slice(0, threshhold)
	const truncatedData = data.slice(threshhold)

	const isTruncated = data.length > threshhold

	return (
		<Div className='flex items-center space-x-1'>
			{isTruncated ? (
				<Fragment>
					{visibleData.map((item) => (
						<ListItemTemplate data={item} key={uuid()} />
					))}
					{
						<HoverCard>
							<HoverCardTrigger className='text-muted-foreground hover:text-foreground inline-flex cursor-pointer items-center gap-x-2 underline-offset-4 hover:underline'>
								<Typography className='whitespace-nowrap' variant='small'>
									{t('ns_common:pagination.ellipsis_count', {
										count: truncatedData.length,
										defaultValue: `... and ${truncatedData.length}`
									})}
								</Typography>
							</HoverCardTrigger>
							<HoverCardContent align='end' className='p-0' side='bottom'>
								<Div className='scroll-fade-y flex max-h-40 overflow-y-auto flex-wrap items-start gap-2 p-2'>
									{truncatedData.map((item) => (
										<ListItemTemplate data={item} key={uuid()} />
									))}
								</Div>
							</HoverCardContent>
						</HoverCard>
					}
				</Fragment>
			) : (
				data.map((item) => <ListItemTemplate data={item} key={uuid()} />)
			)}
		</Div>
	)
}
