import { createLazyFileRoute } from '@tanstack/react-router'
import { Fragment, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { UserRole } from '@common/constants/enums'
import { RoleGuard } from '@components/guards/role-guard'
import { PageAction, PageDescription, PageHeader, PageSeparator, PageTitle, PageWrapper } from '@components/shared/page'
import { useBreadcrumbContext } from '@contexts/breadcrumb-context'
import ReportMasterTable from '@features/packing-manifest/components/data-table'
import DownloadExcelButton from '@features/packing-manifest/components/download-excel-button'
import { usePackingManifestList } from '@features/packing-manifest/hooks/use-packing-manifest-list'

export const Route = createLazyFileRoute('/(features)/_layout/packing-manifest')({
	component: Page
})

function Page() {
	const { t, i18n } = useTranslation()

	// Set page breadcrumb navigation
	const { setBreadcrumb } = useBreadcrumbContext()

	useEffect(() => {
		setBreadcrumb([{ to: '/packing-manifest', text: t('ns_common:navigation.packing_manifest') }])
	}, [i18n.language])

	return (
		<Fragment>
			<title>{t('ns_common:navigation.cargo_weight_check')}</title>
			<meta content={t('ns_packing:descriptions.daily_weighing_report')} name='description' />

			<RoleGuard
				authorizedRoles={[
					UserRole.ADMIN,
					UserRole.MANAGER,
					UserRole.FG_WAREHOUSE_STAFF,
					UserRole.INDUSTRIAL_ENGINEERING_STAFF
				]}>
				<ManifestPageContent />
			</RoleGuard>
		</Fragment>
	)
}

function ManifestPageContent() {
	const { t } = useTranslation()
	const list = usePackingManifestList()
	return (
		<PageWrapper>
			<PageHeader>
				<PageTitle>{t('ns_packing:titles.packing_manifest')}</PageTitle>
				<PageDescription>{t('ns_packing:descriptions.packing_manifest')}</PageDescription>
				<PageAction>
					<DownloadExcelButton filters={list.filters} />
				</PageAction>
			</PageHeader>
			<PageSeparator />
			<ReportMasterTable list={list} />
		</PageWrapper>
	)
}
