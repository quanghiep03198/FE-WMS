import { ArrowLeftIcon, ArrowRightIcon, HomeIcon } from '@radix-ui/react-icons'
import { Link, useRouter } from '@tanstack/react-router'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { Typography } from '@components/customs/typography'
import { Button } from '@components/ui/button'

const Heading: React.FC = () => {
	const { t } = useTranslation('ns_common')
	const router = useRouter()

	return (
		<Div className='border-border bg-background/85 xxl:max-w-8xl sticky top-0 z-20 mx-auto flex w-full max-w-7xl basis-40 items-start justify-between border-b py-10 backdrop-blur'>
			<Div className='space-y-2'>
				<Typography className='font-bold tracking-tight' variant='h1'>
					{t('ns_common:navigation.settings')}
				</Typography>
				<Typography color='muted'>{t('ns_preference:captions.header')}</Typography>
			</Div>
			<Div className='inline-flex items-center'>
				<Tooltip message={t('ns_common:actions.back')} triggerProps={{ asChild: true }}>
					<Button
						disabled={!router.history.canGoBack()}
						size='icon'
						variant='ghost'
						onClick={() => router.history.back()}>
						<ArrowLeftIcon />
					</Button>
				</Tooltip>
				<Tooltip message='Forward' triggerProps={{ asChild: true }}>
					<Button size='icon' variant='ghost' onClick={() => router.history.forward()}>
						<ArrowRightIcon />
					</Button>
				</Tooltip>
				<Tooltip message='Home' triggerProps={{ asChild: true }}>
					<Button asChild size='icon' variant='ghost' onClick={() => router.history.forward()}>
						<Link to='/dashboard'>
							<HomeIcon />
						</Link>
					</Button>
				</Tooltip>
			</Div>
		</Div>
	)
}

export default Heading
