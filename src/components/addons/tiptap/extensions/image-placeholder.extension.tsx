import { mergeAttributes, Node, NodeViewWrapper, ReactNodeViewRenderer } from '@tiptap/react'
import type { CommandProps, NodeViewProps } from '@tiptap/react'
import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'

import { Div } from '../../../customs/div'
import { Input } from '../../../ui/input'
import { useImageUpload } from '../hooks/use-image-upload'
import { NODE_HANDLES_SELECTED_STYLE_CLASSNAME } from '../utils'

export interface ImagePlaceholderOptions {
	HTMLAttributes: Record<string, any>
	onUpload?: (url: string) => void
	onError?: (error: string) => void
}

export const ImagePlaceholder = Node.create<ImagePlaceholderOptions>({
	name: 'image-placeholder',

	addOptions() {
		return {
			HTMLAttributes: {},
			onUpload: () => {},
			onError: () => {}
		}
	},

	group: 'block',

	addAttributes() {
		return { uploadId: { default: null } }
	},

	parseHTML() {
		return [{ tag: `div[data-type="${this.name}"]` }]
	},

	renderHTML({ HTMLAttributes }) {
		return ['div', mergeAttributes(HTMLAttributes)]
	},

	addNodeView() {
		return ReactNodeViewRenderer(ImagePlaceholderComponent, {
			className: NODE_HANDLES_SELECTED_STYLE_CLASSNAME
		})
	},
	addCommands() {
		return {
			insertImagePlaceholder: () => (props: CommandProps) => {
				return props.commands.insertContent({
					type: 'image-placeholder'
				})
			}
		}
	}
})

function ImagePlaceholderComponent(props: NodeViewProps) {
	const { editor, deleteNode, getPos, node } = props
	// const [isExpanded, setIsExpanded] = useState(false)
	// const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload')
	const [altText, setAltText] = useState('')
	// const [urlError, setUrlError] = useState(false)
	// const [isDragActive, setIsDragActive] = useState(false)
	// const { t } = useTranslation()

	const { previewUrl, fileInputRef, handleFileChange, handleRemove } = useImageUpload({
		onUpload: (imageUrl) => {
			const pos = getPos()
			if (typeof pos === 'number') {
				editor
					.chain()
					.focus()
					.insertContentAt(
						{ from: pos, to: pos + node.nodeSize },
						{ type: 'figure', attrs: { src: imageUrl, alt: altText || fileInputRef.current?.files?.[0]?.name } }
					)
					.run()
			}
			handleRemove()
			// setIsExpanded(false)
		},
		onError: deleteNode
	})

	// const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
	// 	e.preventDefault()
	// 	e.stopPropagation()
	// 	setIsDragActive(true)
	// }

	// const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
	// 	e.preventDefault()
	// 	e.stopPropagation()
	// 	setIsDragActive(false)
	// }

	// const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
	// 	e.preventDefault()
	// 	e.stopPropagation()
	// }

	// const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
	// 	e.preventDefault()
	// 	e.stopPropagation()
	// 	setIsDragActive(false)

	// 	const file = e.dataTransfer.files[0]
	// 	if (file) {
	// 		const input = fileInputRef.current
	// 		if (input) {
	// 			const dataTransfer = new DataTransfer()
	// 			dataTransfer.items.add(file)
	// 			input.files = dataTransfer.files
	// 			handleFileChange({ target: input } as any)
	// 		}
	// 	}
	// }

	// const handleInsertEmbed = (e: FormEvent) => {
	// 	e.preventDefault()
	// 	const valid = isValidUrl(url)
	// 	if (!valid) {
	// 		setUrlError(true)
	// 		return
	// 	}
	// 	if (url) {
	// 		editor.chain().focus().setImage({ src: url, alt: altText }).run()
	// 		setIsExpanded(false)
	// 		setUrl('')
	// 		setAltText('')
	// 	}
	// }

	return (
		<NodeViewWrapper className='w-full'>
			{node.attrs.uploadId && <LoaderCircle className='animate-spin' />}
			{previewUrl && (
				<Div className='relative'>
					<img alt='Preview' className='mx-auto object-contain' src={previewUrl} />
					<Div className='absolute inset-0 place-content-center place-items-center bg-neutral-950/50'>
						<LoaderCircle className='animate-spin' />
					</Div>
					<Input
						className='h-8 border-none text-center focus:border-none'
						onChange={(e) => setAltText(e.currentTarget.value)}
					/>
				</Div>
			)}
			<Input
				accept='image/png,image/jpeg,image/webp,image/gif'
				className='hidden'
				id='image-upload'
				ref={fileInputRef}
				type='file'
				onChange={handleFileChange}
			/>
		</NodeViewWrapper>
	)
}
