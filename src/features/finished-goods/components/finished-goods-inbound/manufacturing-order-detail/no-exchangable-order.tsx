import React from 'react'
import { useTranslation } from 'react-i18next'

import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'

const NoExchangeOrder: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Div className='grid place-content-center gap-x-2 rounded-lg border px-4 py-10'>
			<Div className='inline-flex flex-col items-center gap-0.5'>
				<Typography className='font-medium'>No available item</Typography>
				<Typography color='muted' variant='small'>
					{t('ns_inoutbound:description.no_exchangable_order')}
				</Typography>
			</Div>
		</Div>
	)
}

export default NoExchangeOrder
