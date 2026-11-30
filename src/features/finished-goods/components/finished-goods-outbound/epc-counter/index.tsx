import formatIntlNumber from '@common/utils/format-intl-number'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Badge } from '@components/ui/badge'
import { Separator } from '@components/ui/separator'
import { Skeleton } from '@components/ui/skeleton'
import { useInterval, useResetState, useUnmount } from 'ahooks'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { usePageContext } from '../../../contexts/finished-goods-outbound/page-context'

const INTERVAL_TIME = 5 as const

const ScannedEpcCounter: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Div className='relative flex h-full basis-auto flex-col items-center justify-center overflow-clip rounded-lg rounded-b-none border p-4 py-6 @md:py-8 @4xl:h-60 @4xl/playground:rounded-b-md @7xl/layout-wrapper:rounded-b-none @7xl/layout-wrapper:px-6'>
			<ScanningSkeleton />
			<ScanningCounter />
			<Typography
				className='relative z-10 mb-6 line-clamp-1 text-center text-xs text-pretty @md:text-sm'
				color='muted'
				variant='small'>
				{t('ns_inoutbound:counter_box.caption')}
			</Typography>
			<ScanningTimer />
		</Div>
	)
}

const ScanningSkeleton: React.FC = () => {
	const { scanningState } = usePageContext('scanningState')
	return (
		<Div
			className='absolute inset-0 z-0 h-full opacity-0 transition-opacity duration-500 ease-in-out data-[status=success]:opacity-100'
			data-status={scanningState}>
			<Skeleton className='inset-0 h-full w-full animate-[pulse_1.25s_cubic-bezier(0.4,0,0.6,1)_infinite] rounded-[inherit]' />
		</Div>
	)
}

const ScanningCounter: React.FC = () => {
	const { scannedEpc } = usePageContext('scannedEpc')
	const total = scannedEpc?.totalDocs ?? 0
	const { t } = useTranslation()
	const [count, setCount] = useState(total)
	const [interval, setInterval] = useState<number | undefined>(undefined)

	// Counter increment/decrement effect
	const clearInterval = useInterval(() => {
		if (total > count) {
			setCount((count) => (count += Math.min(Math.ceil((total - count) / 100), total - count)))
		} else if (total < count) {
			setCount((count) => count - Math.min(Math.ceil((count - total) / 100), count - total))
		}
	}, interval)

	useEffect(() => {
		if (total !== count) setInterval(INTERVAL_TIME)
		else setInterval(undefined)
	}, [total, count])

	useUnmount(() => {
		clearInterval()
	})

	return (
		<Div className='relative z-10 mb-2 flex items-center justify-center gap-x-3 *:font-medium sm:mb-4'>
			<Typography className='inline-flex items-center gap-x-2 text-lg @md:text-xl'>
				{t('ns_inoutbound:counter_box.label')}
			</Typography>
			<Separator className='bg-foreground h-0.5 w-1.5' />
			<Typography className='inline-flex gap-x-1 self-baseline text-xl tracking-wide @3xl:text-2xl' variant='h4'>
				{formatIntlNumber(count)}
				<Typography as='small' className='text-xs @3xl:text-sm' variant='small'>
					prs
				</Typography>
			</Typography>
		</Div>
	)
}

const ScanningTimer: React.FC = () => {
	const { scanningState } = usePageContext('scanningState')
	const duration = useRef<number>(0)
	const [intervalValue, setIntervalValue, resetInterval] = useResetState(undefined)
	const [scannedTime, setScannedTime, resetScannedTime] = useResetState({
		hours: '00',
		minutes: '00',
		seconds: '00'
	})

	const clearInterval = useInterval(() => {
		duration.current++
		const hours = Math.floor((duration.current / (60 * 60)) % 24)
		const minutes = Math.floor((duration.current / 60) % 60)
		const seconds = Math.floor(duration.current % 60)

		setScannedTime({
			hours: String(hours).length > 1 ? String(hours) : `0${hours}`,
			minutes: String(minutes).length > 1 ? String(minutes) : `0${minutes}`,
			seconds: String(seconds).length > 1 ? String(seconds) : `0${seconds}`
		})
	}, intervalValue)

	useEffect(() => {
		if (scanningState === 'pending') {
			duration.current = 0
			resetInterval()
			resetScannedTime()
		} else if (scanningState === 'success') {
			setIntervalValue(1000)
		} else {
			resetInterval()
		}
		return () => {
			clearInterval()
		}
	}, [scanningState])

	return (
		<Badge className='relative z-10 text-sm'>
			{scannedTime.hours}:{scannedTime.minutes}:{scannedTime.seconds}
		</Badge>
	)
}

export default ScannedEpcCounter
