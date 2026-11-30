import { Button } from '@components/ui/button'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { useToggleListPanel } from '../../../hooks/use-toggle-list-panel'

const ListPanelToggle: React.FC = () => {
	const { listPanelOpen, toggleListPanelOpen } = useToggleListPanel()
	const { t } = useTranslation()
	return (
		<Button
			className='hidden @7xl/playground-wrapper:inline-flex'
			size='sm'
			type='button'
			variant='ghost'
			onClick={() => toggleListPanelOpen()}>
			{listPanelOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
			{listPanelOpen ? t('ns_common:actions.collapse_list_panel') : t('ns_common:actions.open_list_panel')}
		</Button>
	)
}

export default memo(ListPanelToggle)
