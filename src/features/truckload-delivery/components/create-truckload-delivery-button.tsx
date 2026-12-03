import { CircleFadingPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CommonActions } from '@common/constants/enums'
import { Button } from '@components/ui/button'
import { usePageContext } from '../contexts/page-context'

const CreateTruckloadDialogButton: React.FC = () => {
	const { event$ } = usePageContext()
	const { t } = useTranslation()

	return (
		<Button onClick={() => event$.emit({ action: CommonActions.CREATE, payload: null })}>
			<CircleFadingPlus />
			{t('ns_common:actions.add')}
		</Button>
	)
}

export default CreateTruckloadDialogButton
