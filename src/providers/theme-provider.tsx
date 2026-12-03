import { useLocalStorageState } from 'ahooks'
import type { SetState } from 'ahooks/lib/createUseStorageState'
import React, { createContext, useEffect } from 'react'

import { Theme } from '@common/constants/enums'

type ThemeProviderProps = {
	children: React.ReactNode
}

type ThemeProviderState = {
	theme: Theme
	setTheme: (this: unknown, value: SetState<Theme>) => void
}

const ThemeProviderContext = createContext<ThemeProviderState>({
	theme: Theme.SYSTEM,
	setTheme: () => undefined
})

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children, ...props }: ThemeProviderProps) => {
	const [theme, setTheme] = useLocalStorageState<Theme>('theme', {
		defaultValue: window.matchMedia('(prefers-color-scheme:dark)').matches ? Theme.DARK : Theme.LIGHT,
		listenStorageChange: true
	})

	useEffect(() => {
		const root = window.document.documentElement
		root.classList.add('no-transition')
		root.classList.remove(Theme.DARK, Theme.LIGHT)
		if (theme === Theme.SYSTEM) {
			root.classList.add(window.matchMedia('(prefers-color-scheme:dark)').matches ? Theme.DARK : Theme.LIGHT)
		} else root.classList.add(theme as Theme)
		requestAnimationFrame(() => {
			root.classList.remove('no-transition')
		})
	}, [theme])

	return (
		<ThemeProviderContext.Provider
			{...props}
			value={{
				theme,
				setTheme
			}}>
			{children}
		</ThemeProviderContext.Provider>
	)
}

export { ThemeProvider, ThemeProviderContext }
