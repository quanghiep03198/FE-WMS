import { usePrevious } from 'ahooks'
import { PlugZap, Unplug } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Button } from '@components/ui/button'
import type { ButtonProps } from '@components/ui/button'
import { useBrowserTabStatus } from '@hooks/use-browser-tab-status'
import { usePageContext } from '../../../contexts/finished-goods-inbound/page-context'

interface TScanningButtonProps extends Pick<ButtonProps, 'children' | 'variant'> {
	icon: LucideIcon
}

const INACTIVE_TIME = 1000 * 60 * 15 // 15 minutes

const ConnectButton: React.FC = () => {
	const { t, i18n } = useTranslation()
	const { selectedDevice, scanningStatus, setScanningStatus, handleToggleScanning } = usePageContext(
		'scanningStatus',
		'selectedDevice',
		'setScanningStatus',
		'handleToggleScanning',
		'reset'
	)
	const previousStatus = usePrevious(scanningStatus)

	const scanningButtonProps = useMemo<Nullish<TScanningButtonProps>>(() => {
		if (typeof scanningStatus === 'undefined' || scanningStatus === 'disconnected' || scanningStatus === 'connecting')
			return { children: t('ns_common:actions.connect'), variant: 'default', icon: PlugZap }
		if (scanningStatus === 'connected')
			return { children: t('ns_common:actions.disconnect'), variant: 'destructive', icon: Unplug }
	}, [scanningStatus, i18n.language])

	useBrowserTabStatus({
		idleTime: INACTIVE_TIME,
		hiddenTime: INACTIVE_TIME,
		onIdle: () => {
			if (scanningStatus === 'connected') setScanningStatus('disconnected')
		},
		onInactive: () => {
			if (scanningStatus === 'connected') setScanningStatus('disconnected')
		},
		onResume: () => {
			if (previousStatus === 'connected')
				toast.custom(
					() => (
						<Div className='bg-background rounded-lg border p-4 shadow-lg'>
							<Typography className='font-medium' variant='small'>
								{t('ns_inoutbound:notification.browser_tab_resumed')} 🖐
							</Typography>
							<Typography className='block text-pretty' color='muted' variant='small'>
								{t('ns_inoutbound:notification.browser_tab_resumed_message')}
							</Typography>
							<Div className='mt-3 flex items-center justify-end gap-x-1 [&>button]:h-6 [&>button]:rounded-sm'>
								<Button
									size='sm'
									variant='default'
									onClick={() => {
										setScanningStatus('connecting')
										toast.dismiss('welcome-back')
									}}>
									{t('ns_common:actions.connect')}
								</Button>
								<Button size='sm' variant='outline' onClick={() => toast.dismiss('welcome-back')}>
									{t('ns_common:actions.dismiss')}
								</Button>
							</Div>
						</Div>
					),
					{ id: 'welcome-back', duration: 10000 }
				)
		}
	})

	if (!scanningButtonProps) return null

	const ScanningIcon = scanningButtonProps.icon

	return (
		<Button disabled={!selectedDevice} variant={scanningButtonProps.variant} onClick={handleToggleScanning}>
			<ScanningIcon />
			{scanningButtonProps.children}
		</Button>
	)
}

export default ConnectButton
