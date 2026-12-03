import { BotMessageSquare } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Div } from '@components/customs/div'
import { Typewriter } from '@components/customs/type-writter'

const RemindMessage: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Div className='flex justify-center items-center self-center'>
			<BotMessageSquare
				className='animate-in zoom-in-0 slide-in-from-bottom-2 xxl:block mr-2 hidden duration-500'

				size={24}
			/>
			&quot;
			<Typewriter
				className='text-sm italic'
				delay={200}
				text={t('ns_inoutbound:description.inoutbound_form_note')}
			/>
			&quot;
		</Div>
	)
}

export default RemindMessage
