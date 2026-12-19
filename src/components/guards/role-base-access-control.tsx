import { Lock } from 'lucide-react'
import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { UserRole } from '@common/constants/enums'
import { cn } from '@common/utils/cn'
import useAuth from '@hooks/use-auth'

type VisibilityMode = 'mask' | 'invisible' | 'fallback'

type RoleBaseAccessControlVariant =
	| {
			mode?: Exclude<VisibilityMode, 'fallback'>
			fallbackComponent?: undefined
	  }
	| { mode?: Extract<VisibilityMode, 'fallback'>; fallbackComponent: React.ReactNode }

type RoleBaseAccessControlProps = React.PropsWithChildren &
	RoleBaseAccessControlVariant & {
		strict?: boolean
		authorizedRoles: UserRole[]
		classNames?: {
			wrapper?: string
			innerWrapper?: string
		}
	}

export const ACTION_RESTRICTED_TOAST_ID = 'action-restricted-toast'

const RoleBaseAccessControl: React.FC<RoleBaseAccessControlProps> = ({
	children,
	classNames,
	strict = false,
	mode = 'mask',
	authorizedRoles,
	fallbackComponent
}) => {
	const { user } = useAuth()

	const isAccessible = useMemo(() => {
		if (!user) return false
		if (
			!strict &&
			Array.isArray(user.roles) &&
			user.is_system_user &&
			user.roles.every((role) => role === UserRole.ADMIN)
		)
			return true

		const roles = user.roles
		if (!Array.isArray(roles) || roles.length === 0) return false

		const allowed = new Set<UserRole>(authorizedRoles)
		return roles.some((role) => allowed.has(role))
	}, [user, authorizedRoles])

	const { t } = useTranslation()

	const preventActionIfUnauthorized = (e: React.MouseEvent) => {
		if (!isAccessible) {
			e.preventDefault()
			e.stopPropagation()
			toast.warning(t('ns_common:errors.403_notification'), {
				id: ACTION_RESTRICTED_TOAST_ID,
				dismissible: true,
				duration: 5000
			})
		}
	}

	const Component: Record<VisibilityMode, React.ReactNode> = {
		mask: (
			<div
				aria-disabled={!isAccessible}
				className={cn('group/rbac relative', classNames?.wrapper)}
				role='none'
				onContextMenu={preventActionIfUnauthorized}
				onPointerDown={preventActionIfUnauthorized}>
				{!isAccessible && (
					<div
						className='ease absolute inset-0 z-20 flex items-center justify-center gap-x-2 opacity-0 transition-opacity duration-200 group-hover/rbac:opacity-100 group-aria-disabled/rbac:cursor-not-allowed group-aria-disabled/rbac:select-none'
						data-slot='rbac-mask'>
						<Lock className='group-hover/rbac:animate-in group-hover/rbac:zoom-in-0 ease-in-out group-hover/rbac:duration-200' />
					</div>
				)}
				<div
					data-slot='rbac-element'
					className={cn(
						'ease opacity-100 transition-opacity duration-200 group-hover/rbac:opacity-15',
						classNames?.innerWrapper
					)}>
					{children}
				</div>
			</div>
		),
		invisible: null,
		fallback: fallbackComponent
	}

	return isAccessible ? children : Component[mode]
}

export default RoleBaseAccessControl
