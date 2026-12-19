import { useFullscreen } from 'ahooks'
import { Fullscreen } from 'lucide-react'
import React from 'react'

import { Toggle } from '@components/ui/toggle'

const FullScreenToggler: React.FC = () => {
	const [isFullScreen, { enterFullscreen, exitFullscreen }] = useFullscreen(document.body)

	return (
		<Toggle
			className='size-9 aspect-square p-0'
			onClick={() => (isFullScreen ? exitFullscreen() : enterFullscreen())}>
			<Fullscreen />
		</Toggle>
	)
}

export default FullScreenToggler
