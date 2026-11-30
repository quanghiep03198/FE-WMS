import { UserRole } from '@common/constants/enums'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import RoleBaseAccessControl from '@components/guards/role-base-access-control'
import { buttonVariants } from '@components/ui/button'
import { Label } from '@components/ui/label'
import { StockFlow } from '@features/finished-goods/constants/enums'
import { useTranslation } from 'react-i18next'

import DataRestorationSheet from '../../data-restoration'

const DataRestoration: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Div as='section' className='flex w-full flex-col gap-y-3'>
			<Typography className='inline-flex items-center gap-x-2 text-lg font-semibold sm:text-base md:text-base'>
				{t('ns_inoutbound:scanner_setting.data_restoration')}
			</Typography>
			<Div className='grid min-h-24 grid-cols-[3fr_1fr] items-center rounded-md border p-4'>
				<Div className='leading-none text-pretty'>
					<Typography as='h5' className='mb-1 font-medium' variant='small'>
						{t('ns_inoutbound:scanner_setting.restore_deleted_epcs')}
					</Typography>
					<Typography color='muted' variant='small'>
						{t('ns_inoutbound:scanner_setting.data_restoration_note')}
					</Typography>
				</Div>
				<Div className='place-self-center justify-self-end'>
					<RoleBaseAccessControl authorizedRoles={[UserRole.ADMIN, UserRole.MANAGER, UserRole.FG_WAREHOUSE_STAFF]}>
						<Label
							className={buttonVariants({ variant: 'outline', size: 'sm' })}
							htmlFor='data-restoration-sheet-trigger'
							role='button'>
							{t('ns_common:actions.open')}
						</Label>
						<DataRestorationSheet dataType={StockFlow.INBOUND} />
					</RoleBaseAccessControl>
				</Div>
			</Div>
		</Div>
	)
}

export default DataRestoration
