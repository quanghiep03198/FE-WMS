import { BotMessageSquare } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Div } from '@components/customs/div'
import SplitText from '@components/motions/split-text'

const RemindMessage: React.FC = () => {
	const { t } = useTranslation()

	return (
		<Div className='flex justify-center items-center self-center'>
			<BotMessageSquare
				className='animate-in zoom-in-0 slide-in-from-bottom-2 xxl:block mr-2 hidden duration-500'
				size={24}
			/>
			<SplitText
				className='relative z-20 text-foreground align-middle text-sm leading-relaxed sm:text-[10px]'
				delay={25}
				duration={0.25}
				effect='fade'
				hoverEffect='none'
				loop={false}
				mask={false}
				rootMargin='-100px'
				splitType='chars'
				staggerFrom='start'
				tag='h1'
				text={t('ns_inoutbound:description.inoutbound_form_note')}
				threshold={0.1}
			/>
		</Div>
	)
}

export default RemindMessage
