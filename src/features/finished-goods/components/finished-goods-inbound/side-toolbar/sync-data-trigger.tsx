import { hasIn } from 'lodash-es'
import type { IconNode } from 'lucide'
import { CircleCheckBig, CircleDot, CircleMinus, CircleX, LoaderCircle } from 'lucide'
import { MorphIcon } from 'morphicons/react'
import React, { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { v4 as uuid } from 'uuid'

import { cn } from '@common/utils/cn'
import env from '@common/utils/env'
import { Json } from '@common/utils/json'
import { Div } from '@components/customs/div'
import { StatusIndicator } from '@components/customs/status-indicator'
import { Typography, typographyVariants } from '@components/customs/typography'
import SplitText from '@components/motions/split-text'
import { Button } from '@components/ui/button'
import { Trace, TraceIcon, TraceLine } from '@components/ui/trace'
import { useEffectOnce } from '@hooks/use-effect-once'
import { useSocketContext } from '@stores/socket.store'

type SyncProcessState = {
	id: number
	name: string
	status: 'processing' | 'waiting' | 'completed' | 'failed' | 'cancelled'
}

type SyncMessagePayload = {
	id: string
	factory: FactoryCode
}

const SyncDataTrigger: React.FC = () => {
	const { t } = useTranslation()
	const [data, setData] = useState<WsResponseBody<SyncProcessState[]>>(null!)
	const { io, isConnected } = useSocketContext('io', 'isConnected')

	const handleSetData = (data: string) => setData(Json.parse(data))

	useEffectOnce(() => {
		io.on('sync_decker_data', handleSetData)

		return () => {
			io.off('sync_decker_data', handleSetData)
		}
	})

	useEffect(() => {
		if (data?.error) toast.error('Synchronize failed!', { id: 'sync_decker_data_failed' })
	}, [data])

	return (
		<Div as='section' className='flex w-full grow flex-col gap-y-3'>
			<Typography className='inline-flex items-center gap-x-2 text-lg font-semibold sm:text-base md:text-base'>
				{t('ns_inoutbound:scanner_setting.synchronization')}
			</Typography>
			<Div className='flex h-full flex-1 grow flex-col items-stretch gap-6'>
				<Div className='grid grid-cols-[3fr_1fr] gap-x-6 gap-y-4'>
					<Div className='space-y-1'>
						<Typography className='inline-flex items-center gap-x-3 font-semibold' variant='small'>
							{t('ns_inoutbound:scanner_setting.decker_data_synchronization')}
						</Typography>
						<Typography className='block text-pretty' color='muted' variant='small'>
							{t('ns_inoutbound:scanner_setting.decker_data_synchronization_description')}
						</Typography>
					</Div>
					<Div className='relative'>
						<StatusIndicator
							className='absolute top-0 right-0 translate-x-1/2 -translate-y-1/2'
							size='sm'
							state={isConnected ? 'active' : 'down'}
						/>
						<Button
							className='w-full'
							size='sm'
							variant='outline'
							disabled={
								Array.isArray(data?.metadata) && data.metadata.some((item) => item.status === 'processing')
							}
							onClick={() => {
								io.emit('sync_decker_data', {
									id: uuid(),
									factory: env('VITE_APP_TENANT')
								} satisfies SyncMessagePayload)
							}}>
							{t('ns_common:actions.trigger')}
						</Button>
					</Div>
				</Div>
				{hasIn(data, 'metadata') && Array.isArray(data.metadata) && data.metadata.length > 0 ? (
					<Trace className='bg-muted p-4 @7xl/page-container:h-full @7xl/page-container:p-6 gap-0.5 overflow-y-auto rounded-lg'>
						{data.metadata.map((item, index) => {
							const icon: Record<
								SyncProcessState['status'],
								{
									icon: IconNode
									color: string
								}
							> = {
								processing: { icon: LoaderCircle, color: 'var(--foreground)' },
								completed: { icon: CircleCheckBig, color: 'var(--success)' },
								failed: { icon: CircleX, color: 'var(--destructive)' },
								cancelled: { icon: CircleMinus, color: 'var(--muted-foreground)' },
								waiting: { icon: CircleDot, color: 'var(--foreground)' }
							}

							return (
								<Fragment key={item.id}>
									{index > 0 && item.status !== 'waiting' && (
										<svg
											aria-hidden='true'
											className='h-3.5 w-px min-h-0 translate-x-2 text-border data-[status=cancelled]:text-muted-foreground data-[status=processing]:text-muted-foreground data-[status=completed]:text-success'
											data-index={index}
											data-status={item.status}
											viewBox='0 0 1 14'>
											<line
												className='origin-top animate-[sync-line-draw_0.4s_ease-out_both] motion-reduce:animate-none'
												stroke='currentColor'
												x1='0.5'
												x2='0.5'
												y1='0'
												y2='14'
											/>
										</svg>
									)}
									<TraceLine aria-hidden={item.status === 'waiting'} className='aria-hidden:hidden'>
										<TraceIcon
											aria-current={item.status === 'processing'}
											className='aria-current:animate-spin'>
											<MorphIcon
												icon={icon[item.status].icon}
												speed={2}
												spring='snappy'
												stroke={icon[item.status].color}
											/>
										</TraceIcon>
										<SplitText
											delay={25}
											duration={0.25}
											effect='fade'
											hoverEffect='none'
											loop={false}
											mask={false}
											rootMargin='-100px'
											splitType='chars'
											staggerFrom='start'
											tag='span'
											text={t(item.name, { ns: 'ns_rfid', defaultValue: item.name })}
											textAlign='left'
											threshold={0.1}
											trigger={item.status !== 'waiting' ? 'load' : undefined}
											className={typographyVariants({
												variant: 'small',
												className: cn('relative z-20 align-middle leading-relaxed', {
													'text-foreground!': item.status === 'completed',
													'text-muted-foreground!': item.status === 'cancelled',
													'text-destructive!': item.status === 'failed',
													'shimmer text-muted-foreground': item.status === 'processing'
												})
											})}
										/>
									</TraceLine>
								</Fragment>
							)
						})}
					</Trace>
				) : (
					<Div className='bg-muted text-muted-foreground xxl:min-h-44 min-h-48 flex-1 place-content-center place-items-center rounded-md text-center text-sm'>
						{t('ns_rfid:no_sync_process')}
					</Div>
				)}
			</Div>
		</Div>
	)
}

// const StepList = tw.ul`bg-secondary p-4 flex h-48 will-change-contents @7xl/page-container:p-6 @7xl/page-container:gap-3 @7xl/page-container:h-full flex-col gap-y-2 overflow-y-auto transition-height duration-300 ease-out rounded-lg`
// const StepItem = tw.li`flex items-start text-sm gap-2 duration-300 ease-out animate-in fade-in-0`

export default SyncDataTrigger
