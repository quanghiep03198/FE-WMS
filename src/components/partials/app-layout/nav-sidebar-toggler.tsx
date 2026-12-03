import { Menu } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Tooltip } from '@components/customs/tooltip'
import { Button } from '@components/ui/button'
import { useSidebar } from '@components/ui/sidebar'

const NavSidebarToggler: React.FC = () => {
	const { t } = useTranslation()
	const { toggleSidebar } = useSidebar()

	return (
		<Tooltip
			contentProps={{ side: 'bottom', align: 'start' }}
			message={`${t('ns_common:actions.toggle_sidebar')} (ctrl+b)`}
			triggerProps={{ asChild: true }}>
			<Button aria-label='Menu' size='icon' variant='ghost' onClick={toggleSidebar}>
				<Menu />
			</Button>
		</Tooltip>
	)
}

export default NavSidebarToggler
