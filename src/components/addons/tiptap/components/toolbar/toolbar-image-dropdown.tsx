import { zodResolver } from '@hookform/resolvers/zod'
import { ImagePlus, Link2, Upload } from 'lucide-react'
import React, { Fragment, useId, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'
import { object, url } from 'zod'
import type { infer as Infer } from 'zod'

import { Tooltip } from '@components/customs/tooltip'
import { InputFieldControl } from '@components/forms/input'
import { Button, buttonVariants } from '@components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from '@components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@components/ui/dropdown-menu'
import { Form } from '@components/ui/form'
import { useEditorContext } from '../../context/editor-context'

const uploadSchema = object({
	url: url('Invalid image URL')
		.refine((value) => /^https?:\/\//i.test(value), 'Invalid image URL')
		.optional()
})

const ImageDropdown: React.FC = () => {
	const { editor, insertImages } = useEditorContext()
	const fileInputRef = useRef<HTMLInputElement>(null)
	const dialogTriggerId = useId()
	const { t } = useTranslation()
	const form = useForm<Infer<typeof uploadSchema>>({
		resolver: zodResolver(uploadSchema)
	})
	const [dialogOpen, setDialogOpen] = useState<boolean>(false)

	return (
		<Fragment>
			<input
				accept='image/png,image/jpeg,image/webp,image/gif'
				className='hidden'
				ref={fileInputRef}
				type='file'
				onChange={(event) => {
					const files = Array.from(event.currentTarget.files ?? [])
					if (files.length) insertImages(files)
					event.currentTarget.value = ''
				}}
			/>
			<DropdownMenu>
				<Tooltip message={t('ns_common:editor.insert_image')} triggerProps={{ asChild: true }}>
					<DropdownMenuTrigger
						className={buttonVariants({ size: 'icon', variant: 'ghost', className: 'aspect-square h-8 w-8' })}>
						<ImagePlus />
					</DropdownMenuTrigger>
				</Tooltip>
				<DropdownMenuContent align='end'>
					<DropdownMenuItem className='gap-x-2' onSelect={() => fileInputRef.current?.click()}>
						<Upload /> {t('ns_common:editor.choose_image_from_device')}
					</DropdownMenuItem>
					<DropdownMenuItem asChild className='gap-x-2'>
						<label htmlFor={dialogTriggerId}>
							<Link2 /> {t('ns_common:editor.choose_from_url')}
						</label>
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger className='hidden' id={dialogTriggerId} />
				<DialogContent className='items-stretch'>
					<DialogHeader className='text-left'>{t('ns_common:editor.insert_image')}</DialogHeader>
					<Form {...form}>
						<FormDialog
							onSubmit={(e) => {
								e.stopPropagation()
								form.handleSubmit((value) => {
									if (!value.url) return
									editor.commands.setImage({ src: value.url, alt: 'Image' })
									form.reset()
									setDialogOpen(false)
								})(e)
							}}>
							<InputFieldControl
								className='w-full'
								name='url'
								placeholder={t('ns_common:form_placeholder.fill', { object: 'URL', defaultValue: null })}
								type='url'
							/>
							<Button type='submit' onClick={(e) => e.stopPropagation()}>
								{t('ns_common:actions.apply')}
							</Button>
						</FormDialog>
					</Form>
				</DialogContent>
			</Dialog>
		</Fragment>
	)
}

const FormDialog = tw.form`flex flex-col items-stretch gap-y-6 w-full`

export default ImageDropdown
