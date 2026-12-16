import { createLazyFileRoute } from '@tanstack/react-router'
import { Fragment, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { UserRole } from '@common/constants/enums'
import { Div } from '@components/customs/div'
import { RoleGuard } from '@components/guards/role-guard'
import { StockFlow } from '@features/finished-goods/constants/enums'
import DataSection from '@features/report/components/inoutbound-history/data-section'
import PageHeader from '@features/report/components/inoutbound-history/header'
import SearchForm from '@features/report/components/inoutbound-history/search-form'
import useQueryParams from '@hooks/use-query-params'
import { useBreadcrumbContext } from '../../../contexts/breadcrumb-context'

export const Route = createLazyFileRoute('/(features)/_layout/inoutbound-history')({
	component: RouteComponent
})

function RouteComponent() {
	const { t, i18n } = useTranslation()
	const { setBreadcrumb } = useBreadcrumbContext()
	const { searchParams } = useQueryParams<{ order: string; type: StockFlow }>()

	useEffect(() => {
		setBreadcrumb([{ to: '/inoutbound-history', text: t('ns_common:navigation.inoutbound_history') }])
	}, [i18n.language])

	return (
		<Fragment>
			<title>{t('ns_common:navigation.inoutbound_history')}</title>
			<meta content='Search in/outbound progress by order' name='description' />

			<RoleGuard
				authorizedRoles={[
					UserRole.ADMIN,
					UserRole.MANAGER,
					UserRole.FG_WAREHOUSE_STAFF,
					UserRole.INDUSTRIAL_ENGINEERING_STAFF
				]}>
				<Div as='section' className='bg-transparent min-h-(--outlet-wrapper-height) place-content-center space-y-6'>
					<PageHeader />
					<SearchForm />
					{searchParams.order && Object.values(StockFlow).includes(searchParams.type) && <DataSection />}
				</Div>
			</RoleGuard>
		</Fragment>
	)
}
