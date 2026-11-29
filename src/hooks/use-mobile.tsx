/**
 * @deprecated
 * This built-in hook from Shadcn UI is not appropriated for project's configured responsive breakpoint and will be removed in the future.
 */

import { useEffect, useState } from 'react'

const MOBILE_BREAKPOINT = 768

export default function useIsMobile() {
	const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined)

	useEffect(() => {
		const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
		}
		mql.addEventListener('change', onChange)
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
		return () => mql.removeEventListener('change', onChange)
	}, [])

	return !!isMobile
}
