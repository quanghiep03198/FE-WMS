import type { ButtonProps } from '@components/ui/button'
import { Button } from '@components/ui/button'
import { useFullscreen } from 'ahooks'
import { Fullscreen } from 'lucide-react'
import React from 'react'

const FullScreenToggler: React.FC<ButtonProps> = (props) => {
	const [isFullScreen, { enterFullscreen, exitFullscreen }] = useFullscreen(document.body, {})

	return (
		<Button
			size='icon'
			variant={isFullScreen ? 'secondary' : 'ghost'}
			onClick={() => {
				if (isFullScreen) exitFullscreen()
				enterFullscreen()
			}}
			{...props}>
			<Fullscreen />
		</Button>
	)
}

export default FullScreenToggler
