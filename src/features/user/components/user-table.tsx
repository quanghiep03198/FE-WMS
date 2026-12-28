import { createColumnHelper } from '@tanstack/react-table'
import { format } from 'date-fns'
import { capitalize } from 'lodash-es'
import { CircleCheck, CircleMinus } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { default as DataTable } from '@components/addons/tanstack-table'
import TableCellText from '@components/addons/tanstack-table/components/table-cell-text'
import { ROW_ACTIONS_COLUMN_ID } from '@components/addons/tanstack-table/constants'
import { Div } from '@components/customs/div'
import EllipsisList from '@components/customs/ellipsis-list'
import { Typography } from '@components/customs/typography'
import { Avatar, AvatarFallback, AvatarImage } from '@components/ui/avatar'
import { Badge } from '@components/ui/badge'
import type { IUser } from '@features/auth/types'
import { useDateLocale } from '@hooks/use-date-locale'
import { useGetUsersQuery } from '../hooks/use-user-request'
import RoleBadge from './role-badge'
import UserActionDropdown from './user-action-dropdown'
import UserTableToolbar from './user-table-toolbar'

const UserTable: React.FC = () => {
	const { t, i18n } = useTranslation()
	const columnHelper = createColumnHelper<IUser>()
	const { data, isLoading } = useGetUsersQuery()
	const dateLocale = useDateLocale()

	const columns = useMemo(() => {
		return [
			columnHelper.accessor('username', {
				header: t('ns_auth:fields.username'),
				enableGlobalFilter: true,
				enableColumnFilter: true,
				enableHiding: false,
				enableSorting: true,
				enableResizing: true,
				filterFn: 'fuzzy',
				cell: ({ row, getValue }) => (
					<Div className='inline-flex items-center gap-x-2'>
						<Avatar className='size-7'>
							<AvatarImage alt={getValue()} src={row.original?.avatar} />
							<AvatarFallback>G</AvatarFallback>
						</Avatar>
						<Typography className='line-clamp-1 font-medium' variant='small'>
							{getValue()}
						</Typography>
					</Div>
				)
			}),
			columnHelper.display({
				id: 'password',
				header: t('ns_auth:fields.password'),
				enableHiding: true,
				cell: () => '******'
			}),
			columnHelper.accessor('display_name', {
				header: t('ns_auth:fields.display_name'),
				enableSorting: true,
				enableColumnFilter: true,
				enableGlobalFilter: true,
				enableResizing: true,
				enableHiding: true,
				cell: TableCellText,
				filterFn: 'fuzzy'
			}),
			columnHelper.accessor('email', {
				header: t('ns_auth:fields.email'),
				cell: TableCellText,
				enableSorting: true,
				enableColumnFilter: true,
				enableGlobalFilter: true,
				enableResizing: true,
				enableHiding: false,
				filterFn: 'fuzzy'
			}),

			columnHelper.accessor('roles', {
				header: t('ns_auth:fields.role'),
				cell: ({ getValue }) => {
					const roles = getValue()
					return roles.length === 0 ? (
						<Typography color='muted' variant='small'>
							{t('ns_common:titles.unknown')}
						</Typography>
					) : (
						<EllipsisList data={roles} template={RoleBadge} threshhold={1} />
					)
				},
				filterFn: 'subset',
				enableSorting: true,
				enableColumnFilter: true,
				enableGlobalFilter: false,
				enableResizing: true,
				enableHiding: true
			}),
			columnHelper.accessor('created_at', {
				header: t('ns_auth:fields.joined_system_date'),
				enableSorting: true,
				enableResizing: true,
				enableHiding: true,
				enableGlobalFilter: false,
				cell: ({ getValue }) => {
					const value = getValue()
					if (!value)
						return (
							<Typography color='muted' variant='small'>
								{t('ns_common:titles.unknown')}
							</Typography>
						)
					return capitalize(format(new Date(value), 'yyyy-MM-dd', { locale: dateLocale }))
				}
			}),
			columnHelper.accessor('deleted', {
				id: 'deleted',
				header: t('ns_common:common_fields.status'),
				enableHiding: true,
				enableSorting: true,
				enableColumnFilter: true,
				enableGlobalFilter: true,
				enableResizing: true,
				cell: ({ getValue }) => {
					const deleted = getValue()
					return (
						<Badge
							className='justify-center gap-x-2 rounded-l-full rounded-r-full whitespace-nowrap'
							variant='outline'>
							{!deleted ? (
								<CircleCheck
									aria-current={!deleted}
									className='stroke-muted-foreground aria-current:stroke-success'
								/>
							) : (
								<CircleMinus
									aria-current={!deleted}
									className='stroke-muted-foreground aria-current:stroke-success'
								/>
							)}
							{t(!deleted ? 'ns_common:status.active' : 'ns_common:status.deactivated')}
						</Badge>
					)
				}
			}),
			columnHelper.display({
				id: ROW_ACTIONS_COLUMN_ID,
				meta: { align: 'center' },
				size: 60,
				maxSize: 60,
				enableHiding: false,
				cell: UserActionDropdown
			})
		]
	}, [i18n.language])

	return (
		<DataTable
			border='bottom-only'
			columns={columns}
			data={data!}
			loading={isLoading}
			virtualizerOptions={{ estimateSize: 50 }}
			containerProps={{
				style: { height: 'calc(var(--outlet-wrapper-height) - 12.5rem)' }
			}}
			toolbarProps={{
				override: true,
				render: UserTableToolbar
			}}
		/>
	)
}

export default UserTable
