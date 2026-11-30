import AppLogo from '@components/shared/app-logo'
import GridBackground from '@components/shared/grid-background'

import '@styles/nprogress.css'

import { useEventListener } from 'ahooks'
import nProgress from 'nprogress'
import { Fragment, useEffect } from 'react'

import { Div } from '../customs/div'

export default function Loading({ withContent = true }: { withContent?: boolean }) {
	nProgress.configure({
		showSpinner: false
	})

	useEffect(() => {
		nProgress.start()

		return () => {
			nProgress.done()
		}
	}, [])

	useEventListener('load', () => {
		document.startViewTransition()
	})

	return (
		<Fragment>
			<title>Loading ...</title>
			{withContent && (
				<Div
					className='group relative grid h-screen w-screen place-content-center place-items-center'
					data-state='expanded'>
					<Div className='z-10 h-full w-full animate-[fade-in_0.25s_ease-out_forwards]'>
						<AppLogo />
					</Div>
					<GridBackground />
				</Div>
			)}
		</Fragment>
	)
}
