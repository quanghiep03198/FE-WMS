import { type Level as HeadingLevel } from '@tiptap/extension-heading'
import { Heading1, Heading2, Heading3, Type } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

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

type Level = 0 | HeadingLevel
type BlockTypeItem = { icon: LucideIcon; label: string; value: Level }

export const StyleDropdownMenu: React.FC = () => {
	const { editor } = useEditorContext()
	const { t, i18n } = useTranslation()

	const getCurrentStyle = ((): BlockTypeItem => {
		switch (true) {
			case editor.isActive('heading', { level: 1 }):
				return {
					label: t('ns_common:editor.heading_1'),
					value: 1,
					icon: Heading1
				}
			case editor.isActive('heading', { level: 2 }):
				return {
					label: t('ns_common:editor.heading_2'),
					value: 2,
					icon: Heading2
				}
			case editor.isActive('heading', { level: 3 }):
				return {
					label: t('ns_common:editor.heading_3'),
					value: 3,
					icon: Heading3
				}
			default:
				return {
					label: t('ns_common:editor.normal_text'),
					value: 0,
					icon: Type
				}
		}
	})()

	const presetStyles: Array<BlockTypeItem> = useMemo(
		() => [
			{ label: 'Văn bản thường', value: 0, icon: Type },
			{
				label: t('ns_common:editor.heading_1'),
				value: 1,
				icon: Heading1
			},
			{
				label: t('ns_common:editor.heading_2'),
				value: 2,
				icon: Heading2
			},
			{
				label: t('ns_common:editor.heading_3'),
				value: 3,
				icon: Heading3
			}
		],
		[i18n.language]
	)

	return (
		<DropdownMenu>
			<Tooltip message={t('ns_common:editor.typography')} triggerProps={{ asChild: true }}>
				<DropdownMenuTrigger
					className={buttonVariants({ size: 'sm', className: 'h-8', variant: 'secondary' })}
					type='button'>
					{(() => {
						const StyleIcon = getCurrentStyle.icon
						return <StyleIcon />
					})()}{' '}
					{getCurrentStyle.label}
				</DropdownMenuTrigger>
			</Tooltip>
			<DropdownMenuContent>
				<DropdownMenuRadioGroup
					value={getCurrentStyle.value.toString()}
					onValueChange={(value) => {
						if (value === '0') {
							editor.commands.setParagraph()
							return
						}
						editor
							.chain()
							.focus()
							.toggleHeading({ level: +value as HeadingLevel })
							.run()
					}}>
					{presetStyles.map(({ icon: StyleIcon, ...style }) => (
						<DropdownMenuRadioItem className='gap-x-2' key={style.value} value={String(style.value)}>
							<StyleIcon /> {style.label}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
