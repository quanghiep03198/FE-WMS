import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@components/ui/button'
import useMediaQuery from '@hooks/use-media-query'
import { useDownloadReport } from '../../hooks/finished-goods-inbound/use-download-report'

const DownloadExcelDropdown: React.FC = () => {
	const { t } = useTranslation()
	const isLargeScreen = useMediaQuery('(min-width: 1024px)')
	const handleDownloadReport = useDownloadReport()

	return (
		<Button
			size={isLargeScreen ? 'default' : 'icon'}
			variant={isLargeScreen ? 'default' : 'outline'}
			onClick={() => handleDownloadReport()}>
			<Download />
			{isLargeScreen && t('ns_common:actions.download_excel')}
		</Button>
	)
}

export default DownloadExcelDropdown
