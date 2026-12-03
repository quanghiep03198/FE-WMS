import { useQueryClient } from '@tanstack/react-query'
import { saveAs } from 'file-saver'
import { pick } from 'lodash-es'
import { Download } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { TRANSLATED_FACTORY } from '@common/constants/constants'
import type { FactoryCode } from '@common/constants/enums'
import env from '@common/utils/env'
import { Button } from '@components/ui/button'
import { DefectiveGoodsService } from '@features/defective-goods/services/defective-goods.service'
import useMediaQuery from '@hooks/use-media-query'
import useQueryParams from '@hooks/use-query-params'
import { DefectiveGoodsQueryKey } from '../../hooks/use-defective-goods-request'
import type { IDefectiveGoodsInboundReport } from '../../types'

const TOAST_ID = 'download_defective_goods_inbound_report'

const DownloadExcelButton: React.FC = () => {
	const { t } = useTranslation()
	const queryClient = useQueryClient()
	const [isDownloading, setIsDownloading] = useState<boolean>(false)
	const isLargeScreen = useMediaQuery('(min-width: 1024px)')
	const { searchParams } = useQueryParams<{ 'date:eq': string }>()

	const queryData = queryClient.getQueryData<ResponseBody<IDefectiveGoodsInboundReport>>([
		DefectiveGoodsQueryKey.DEFECTIVE_GOODS_INBOUND_REPORT,
		pick(searchParams, ['date:eq'])
	])

	const handleDownloadReport = async () => {
		const factory = env<FactoryCode>('VITE_APP_TENANT')
		toast.loading(t('ns_common:notification.downloading'), { id: TOAST_ID })
		const translatedFactory = t(TRANSLATED_FACTORY[factory], { ns: 'ns_common', defaultValue: factory })
		setIsDownloading(true)

		try {
			const blob = await DefectiveGoodsService.downloadInboundReport(searchParams)
			saveAs(
				blob,
				t('ns_inoutbound:titles.file_daily_defective_goods_inbound_report', {
					factory: translatedFactory,
					date: searchParams['date:eq'],
					defaultValue: null
				}) + '.xlsx'
			)
			toast.success(t('ns_common:notification.success'), { id: TOAST_ID })
		} catch {
			toast.error(t('ns_common:notification.error'), { id: TOAST_ID })
		} finally {
			setIsDownloading(false)
		}
	}

	return (
		<Button
			disabled={isDownloading || !Array.isArray(queryData?.metadata) || queryData?.metadata?.length === 0}
			size={isLargeScreen ? 'default' : 'icon'}
			variant={isLargeScreen ? 'default' : 'outline'}
			onClick={() => handleDownloadReport()}>
			<Download />
			{isLargeScreen && t('ns_common:actions.download_excel')}
		</Button>
	)
}

export default DownloadExcelButton
