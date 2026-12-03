import { HttpStatusCode } from 'axios'
import React from 'react'
import { useTranslation } from 'react-i18next'

import type { FactoryCode } from '@common/constants/enums'
import env from '@common/utils/env'
import { isIPv4 } from '@common/utils/ip'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Separator } from '@components/ui/separator'
import { __hostRegistry } from '@configs/host-registry.config'

const IpPolicyGuard: React.FC<React.PropsWithChildren> = ({ children }) => {
	const { t } = useTranslation()
	const currentHostRegistry = __hostRegistry.get(env<FactoryCode>('VITE_APP_TENANT'))

	const shouldCheck = env('VITE_NODE_ENV') === 'production'
	const isNotCompatible = shouldCheck && !isIPv4(window.location.hostname)
	const movedPermanentlyURL = currentHostRegistry
		? `http://${currentHostRegistry.ip}:${env('VITE_APP_PORT')}${window.location.pathname}`
		: ''

	if (isNotCompatible)
		return (
			<Div className='grid min-h-(--outlet-wrapper-height) w-full place-items-center gap-y-3'>
				<Div>
					<Div className='flex items-center gap-x-4'>
						<Typography className='font-semibold' color='destructive'>
							{HttpStatusCode.BadGateway}
						</Typography>
						<Separator className='h-5 w-0.5' orientation='vertical' />
						<Typography variant='h4'>{t('ns_common:errors.502')}</Typography>
					</Div>
					<Typography
						className='mt-2 mb-6 max-w-3xl text-base leading-7 text-pretty'
						color='muted'
						variant='p'
						dangerouslySetInnerHTML={{
							__html: t('ns_common:errors.502_message', {
								url: /* html */ `<a href='${movedPermanentlyURL}' style='font-weight: 600; color:var(--active);'>URL</a>`,
								factoryCode: t(`ns_common:factory.${env<FactoryCode>('VITE_APP_TENANT')}`, {
									defaultValue: env<FactoryCode>('VITE_APP_TENANT')
								}),
								defaultValue: null
							})
						}}
					/>
				</Div>
			</Div>
		)

	return children
}

export default IpPolicyGuard
