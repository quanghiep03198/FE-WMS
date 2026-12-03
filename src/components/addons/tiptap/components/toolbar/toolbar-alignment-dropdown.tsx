import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { Tooltip } from '../../../../customs/tooltip'
import { buttonVariants } from '../../../../ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger
} from '../../../../ui/dropdown-menu'
import { useEditorContext } from '../../context/editor-context'

type AlignmentOption = {
	icon: LucideIcon
	value: 'left' | 'right' | 'center' | 'justify'
	label: string
}

export const AlignmentDropdownMenu: React.FC = () => {
	const { editor } = useEditorContext()
	const { t, i18n } = useTranslation()
	const presetAlignments: Array<AlignmentOption> = useMemo(
		() => [
			{
				icon: AlignLeft,
				value: 'left',
				label: String(t('ns_common:editor.align_left'))
			},
			{
				icon: AlignRight,
				value: 'right',
				label: String(t('ns_common:editor.align_right'))
			},
			{
				icon: AlignCenter,
				value: 'center',
				label: String(t('ns_common:editor.align_center'))
			},
			{
				icon: AlignJustify,
				value: 'justify',
				label: String(t('ns_common:editor.align_justify'))
			}
		],
		[i18n.language]
	)
	const getCurrentAlignment = useCallback((): Omit<AlignmentOption, 'label'> => {
		switch (true) {
			case editor.isActive({ textAlign: 'left' }):
				return {
					icon: AlignLeft,
					value: 'left'
				}
			case editor.isActive({ textAlign: 'right' }):
				return {
					icon: AlignRight,
					value: 'right'
				}
			case editor.isActive({ textAlign: 'center' }):
				return {
					icon: AlignCenter,
					value: 'center'
				}
			case editor.isActive({ textAlign: 'justify' }):
				return {
					icon: AlignJustify,
					value: 'justify'
				}

			default:
				return {
					icon: AlignLeft,
					value: 'left'
				}
		}
	}, [
		editor.isActive({ textAlign: 'left' }),
		editor.isActive({ textAlign: 'right' }),
		editor.isActive({ textAlign: 'center' }),
		editor.isActive({ textAlign: 'justify' })
	])

	const [alignmentState, setAlignmentState] = useState<Omit<AlignmentOption, 'label'>>(getCurrentAlignment())

	useLayoutEffect(() => {
		setAlignmentState(getCurrentAlignment())
	}, [])

	editor.on('focus', () => {
		setAlignmentState(getCurrentAlignment())
	})

	return (
		<DropdownMenu>
			<Tooltip message={t('ns_common:editor.alignment')} triggerProps={{ asChild: true }}>
				<DropdownMenuTrigger
					className={buttonVariants({ size: 'icon', className: 'aspect-square size-8!', variant: 'ghost' })}
					type='button'>
					{(() => {
						const AlignmentIcon = alignmentState.icon
						return <AlignmentIcon />
					})()}
				</DropdownMenuTrigger>
			</Tooltip>
			<DropdownMenuContent>
				<DropdownMenuRadioGroup
					className='flex list-none flex-row! gap-x-2'
					value={alignmentState?.value}
					onValueChange={(value) => {
						editor.commands.setTextAlign(value)
						setAlignmentState(getCurrentAlignment())
					}}>
					{presetAlignments.map(({ icon: AlignmentIcon, ...option }) => (
						<Tooltip key={option.value} message={option.label}>
							<DropdownMenuRadioItem
								key={option.value}
								value={option.value}
								className={cn('hover:bg-accent hover:text-accent-foreground p-2 [&>span]:hidden', {
									'bg-secondary': alignmentState?.value === option.value
								})}>
								<AlignmentIcon size={16} />
							</DropdownMenuRadioItem>
						</Tooltip>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
