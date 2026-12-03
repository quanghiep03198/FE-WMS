import { use } from 'react'

import { ThemeProviderContext } from '@providers/theme-provider'

export default function useTheme() {
	return use(ThemeProviderContext)
}
