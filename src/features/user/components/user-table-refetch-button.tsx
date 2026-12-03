import { RefreshCcw } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Tooltip } from '@components/customs/tooltip'
import { Button } from '@components/ui/button'
import type { ButtonProps } from '@components/ui/button'
import useMediaQuery from '@hooks/use-media-query'
import { useGetUsersQuery } from '../hooks/use-user-request'

const UserTableRefreshButton: React.FC<ButtonProps> = (props) => {
	const isMobile = useMediaQuery('(max-width: 767px')
	const { refetch } = useGetUsersQuery()

	const { t } = useTranslation()

	return (
		<Tooltip contentProps={{ hidden: !isMobile }} message={t('ns_common:actions.reload')}>
			<Button
				size={isMobile ? 'icon' : 'default'}
				variant={isMobile ? 'ghost' : 'outline'}
				onClick={() => refetch()}
				{...props}>
				<RefreshCcw /> {!isMobile && t('ns_common:actions.reload')}
			</Button>
		</Tooltip>
	)
}

export default UserTableRefreshButton
