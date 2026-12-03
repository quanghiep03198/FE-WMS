import { useEventListener } from 'ahooks'
import { Server, ServerCrash } from 'lucide'
import { MorphIcon } from 'morphicons/react'
import { useState } from 'react'

import { Div } from '@components/customs/div'
import { StatusIndicator } from '@components/customs/status-indicator'
import { NETWORK_CONNECTION_CHANGE } from '@components/shared/network-detector'

const NetworkInsight: React.FC<React.ComponentProps<'div'>> = () => {
	const [isNetworkAvailable, setIsNetworkAvailable] = useState<boolean>(true)

	useEventListener<any>(NETWORK_CONNECTION_CHANGE, (e: CustomEvent<boolean>) => {
		setIsNetworkAvailable(e.detail)
	})

	return (
		<Div className='relative mr-2'>
			<MorphIcon
				className={!isNetworkAvailable ? 'stroke-muted-foreground' : 'stroke-foreground'}
				icon={isNetworkAvailable ? Server : ServerCrash}
				size={18}
				speed={2}
				spring='smooth'
			/>

			<StatusIndicator
				className='absolute top-0 right-0 translate-x-1 -translate-y-1'
				size='sm'
				state={isNetworkAvailable ? 'active' : 'down'}
			/>
		</Div>
	)
}

export default NetworkInsight
