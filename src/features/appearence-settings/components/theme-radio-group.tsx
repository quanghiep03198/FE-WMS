import React from 'react'

import type { Theme } from '@common/constants/enums'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Label } from '@components/ui/label'
import { RadioGroup, RadioGroupItem } from '@components/ui/radio-group'
import useTheme from '@hooks/use-theme'

const ThemeRadioGroup: React.FC = () => {
	const { theme, setTheme } = useTheme()

	return (
		<RadioGroup
			className='grid max-w-md grid-cols-2 gap-8 pt-2'
			defaultValue={theme}
			onValueChange={(value) => {
				setTheme(value as Theme)
			}}>
			<Label className='[&:has([data-state=checked])>Div]:border-primary'>
				<RadioGroupItem className='sr-only' value='light' />
				<Div className='border-muted hover:border-accent items-center rounded-md border-2 p-1'>
					<Div className='space-y-2 rounded-sm bg-neutral-200 p-2'>
						<Div className='space-y-2 rounded-md bg-white p-2 shadow-sm'>
							<Div className='h-2 w-20 rounded-lg bg-neutral-200' />
							<Div className='h-2 w-25 rounded-lg bg-neutral-200' />
						</Div>
						<Div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm'>
							<Div className='h-4 w-4 rounded-full bg-neutral-200' />
							<Div className='h-2 w-25 rounded-lg bg-neutral-200' />
						</Div>
						<Div className='flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm'>
							<Div className='h-4 w-4 rounded-full bg-neutral-200' />
							<Div className='h-2 w-25 rounded-lg bg-neutral-200' />
						</Div>
					</Div>
				</Div>
				<Typography className='block w-full p-2 text-center font-normal'>Light</Typography>
			</Label>

			<Label className='[&:has([data-state=checked])>Div]:border-primary'>
				<RadioGroupItem className='sr-only' value='dark' />
				<Div className='border-muted bg-popover hover:bg-accent hover:text-accent-foreground items-center rounded-md border-2 p-1'>
					<Div className='space-y-2 rounded-sm bg-neutral-950 p-2'>
						<Div className='space-y-2 rounded-md bg-neutral-800 p-2 shadow-sm'>
							<Div className='h-2 w-20 rounded-lg bg-neutral-400' />
							<Div className='w-25ded-lg h-2 bg-neutral-400' />
						</Div>
						<Div className='flex items-center space-x-2 rounded-md bg-neutral-800 p-2 shadow-sm'>
							<Div className='h-4 w-4 rounded-full bg-neutral-400' />
							<Div className='h-2 w-25 rounded-lg bg-neutral-400' />
						</Div>
						<Div className='flex items-center space-x-2 rounded-md bg-neutral-800 p-2 shadow-sm'>
							<Div className='h-4 w-4 rounded-full bg-neutral-400' />
							<Div className='h-2 w-25 rounded-lg bg-neutral-400' />
						</Div>
					</Div>
				</Div>
				<Typography className='block w-full p-2 text-center font-normal'>Dark</Typography>
			</Label>
		</RadioGroup>
	)
}

ThemeRadioGroup.displayName = 'ThemeRadioGroup'

export default ThemeRadioGroup
