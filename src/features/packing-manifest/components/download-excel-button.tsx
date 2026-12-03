import { Download, LoaderCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@components/ui/button'
import { useExportPackingManifest } from '@features/packing-manifest/hooks/use-export-packing-manifest'
import type { ManifestFilters } from '@features/packing-manifest/utils/manifest-query'

const DownloadExcelButton: React.FC<{ filters: ManifestFilters }> = ({ filters }) => {
	const { t } = useTranslation()
	const { isRunning, start } = useExportPackingManifest(filters)

	return (
		<Button disabled={isRunning} onClick={() => void start()}>
			{isRunning ? (
				<LoaderCircle className={isRunning ? 'animate-spin' : undefined} />
			) : (
				<Download className={isRunning ? 'animate-spin' : undefined} />
			)}{' '}
			{t('ns_common:actions.download_excel')}
		</Button>
	)
}

export default DownloadExcelButton
