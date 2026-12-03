import { cn } from '@common/utils/cn'

import '@components/addons/tiptap/index'

import { Image } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { Tooltip } from '@components/customs/tooltip'
import { Button } from '@components/ui/button'
import type { ButtonProps } from '@components/ui/button'
import { useEditorContext } from '../../context/editor-context'

const ImagePlaceholderToolbar: React.FC<ButtonProps> = ({ className, onClick, children, ...props }) => {
	const { editor } = useEditorContext()
	const { t } = useTranslation()

	return (
		<Tooltip message={t('ns_common:editor.insert_image')} triggerProps={{ asChild: true }}>
			<Button
				className={cn('aspect-square size-8 p-0', editor?.isActive('image-placeholder') && 'bg-accent', className)}
				size='icon'
				type='button'
				variant='ghost'
				onClick={(e) => {
					e.preventDefault()
					editor?.chain().focus().insertImagePlaceholder().run()
					onClick?.(e)
				}}
				{...props}>
				{children ?? <Image className='h-4 w-4' />}
			</Button>
		</Tooltip>
	)
}

ImagePlaceholderToolbar.displayName = 'ImagePlaceholderToolbar'

export { ImagePlaceholderToolbar }
