import { saveAs } from 'file-saver'
import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { TRANSLATED_FACTORY } from '@common/constants/constants'
import type { FactoryCode } from '@common/constants/enums'
import env from '@common/utils/env'
import { Button } from '@components/ui/button'
import { useGetDefectiveGoodsInventoryQuery } from '@features/defective-goods/hooks/use-defective-goods-request'
import { DefectiveGoodsService } from '@features/defective-goods/services/defective-goods.service'

const DownloadExcelButton: React.FC = () => {
	const { t } = useTranslation()
	const { data } = useGetDefectiveGoodsInventoryQuery()

	const handleDownloadExcel = async () => {
		const id = toast.loading(t('ns_common:notification.downloading'))
		const factory = t(TRANSLATED_FACTORY[env<FactoryCode>('VITE_APP_TENANT')], {
			ns: 'ns_common',
			defaultValue: env<FactoryCode>('VITE_APP_TENANT')
		}) as string

		try {
			const blob = await DefectiveGoodsService.downloadDefectiveGoodsInventoryReport()
			saveAs(
				blob,
				t('ns_inoutbound:titles.file_defective_goods_inventory_report', {
					factory,
					defaultValue: `Defective goods inventory  ~ ${factory}`
				}) + '.xlsx'
			)
			toast.success(t('ns_common:notification.success'), { id })
		} catch {
			toast.error(t('ns_common:notification.error'), { id })
		}
	}

	return (
		<Button disabled={!Array.isArray(data) || data.length === 0} onClick={handleDownloadExcel}>
			<Download /> {t('ns_common:actions.download_excel')}
		</Button>
	)
}

export default DownloadExcelButton
