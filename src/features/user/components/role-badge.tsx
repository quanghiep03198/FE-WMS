import { ShieldUser, User, UserCog, UserStar } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { UserRole } from '@common/constants/enums'
import { Badge } from '@components/ui/badge'

const RoleBadge: React.FC<{ data: UserRole }> = ({ data }) => {
	const { t } = useTranslation()

	const RoleIcon: LucideIcon = (() => {
		switch (data) {
			case UserRole.ADMIN:
				return UserCog
			case UserRole.MANAGER:
				return UserStar
			case UserRole.SECURITY_GUARD:
				return ShieldUser
			default:
				return User
		}
	})()

	return (
		<Badge className='flex-nowrap whitespace-nowrap' title={t(`ns_auth:roles.${data}`)} variant='secondary'>
			<RoleIcon size={18} />
			{t(`ns_auth:roles.${data}`)}
		</Badge>
	)
}

export default RoleBadge
