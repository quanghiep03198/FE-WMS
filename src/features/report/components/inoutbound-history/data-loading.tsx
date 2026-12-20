import { LoaderCircle } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'

const DataLoading: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Div className='mx-auto flex h-40 max-w-4xl items-center justify-center gap-x-2'>
			<LoaderCircle className='animate-spin' size={20} />
			<Typography className='shimmer text-muted-foreground' variant='small'>
				{t('ns_common:status.loading')}
			</Typography>
		</Div>
	)
}

export default DataLoading
