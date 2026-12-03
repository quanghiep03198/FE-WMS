import { DotsHorizontalIcon } from '@radix-ui/react-icons'
import type { Row } from '@tanstack/react-table'
import { Lock, Pencil, Trash2 } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { UserRole } from '@common/constants/enums'
import RoleBaseAccessControl from '@components/guards/role-base-access-control'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@components/ui/dropdown-menu'
import type { IStorageLocation } from '@features/warehouse/types'

type WarehouseRowActionsProps = {
	row: Row<IStorageLocation>
	onEdit: () => void
	onDelete: () => void
}

const StorageRowActions: React.FC<WarehouseRowActionsProps> = (props) => {
	const { t } = useTranslation()

	return (
		<DropdownMenu>
			<DropdownMenuTrigger className='border-none ring-0 outline-none focus-within:outline-none' role='button'>
				<DotsHorizontalIcon />
				<span className='sr-only'>Open menu</span>
			</DropdownMenuTrigger>
			<DropdownMenuContent align='end' className='min-w-40'>
				<RoleBaseAccessControl
					authorizedRoles={[UserRole.ADMIN, UserRole.MANAGER]}
					mode='fallback'
					fallbackComponent={
						<DropdownMenuItem disabled className='flex items-center gap-x-3'>
							<Lock />
							{t('ns_common:actions.update')}
						</DropdownMenuItem>
					}>
					<DropdownMenuItem
						className='flex items-center gap-x-3'
						onClick={() => {
							if (props.onEdit && typeof props.onEdit === 'function') props.onEdit()
						}}>
						<Pencil />
						{t('ns_common:actions.update')}
					</DropdownMenuItem>
				</RoleBaseAccessControl>
				<RoleBaseAccessControl
					authorizedRoles={[UserRole.ADMIN, UserRole.MANAGER]}
					mode='fallback'
					fallbackComponent={
						<DropdownMenuItem disabled className='flex items-center gap-x-3'>
							<Lock />
							{t('ns_common:actions.delete')}
						</DropdownMenuItem>
					}>
					<DropdownMenuItem
						className='flex items-center gap-x-3'
						onClick={() => {
							if (props.onDelete && typeof props.onDelete === 'function') props.onDelete()
						}}>
						<Trash2 />
						{t('ns_common:actions.delete')}
					</DropdownMenuItem>
				</RoleBaseAccessControl>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export default StorageRowActions
