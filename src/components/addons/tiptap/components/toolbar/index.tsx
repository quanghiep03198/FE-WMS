'use no memo'

import { useEditorState } from '@tiptap/react'
import {
	Baseline,
	Bold,
	ChevronLeft,
	ChevronRight,
	Code,
	Highlighter,
	Italic,
	List,
	ListOrdered,
	ListTodo,
	PencilLine,
	Quote,
	Redo2,
	Strikethrough,
	Underline,
	Undo2
} from 'lucide-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { Div } from '@components/customs/div'
import { Tooltip } from '@components/customs/tooltip'
import { GhostButton } from '@components/shared/ghost-button'
import { Button } from '@components/ui/button'
import { Separator } from '@components/ui/separator'
import useScrollOnDrag from '@hooks/use-scroll-ondrag'
import { useEditorContext } from '../../context/editor-context'
import { AlignmentDropdownMenu } from './toolbar-alignment-dropdown'
import ToolbarColorPicker from './toolbar-color-picker'
import FontSizeInput from './toolbar-font-size-input'
import ImageDropdown from './toolbar-image-dropdown'
import { LinkPopover } from './toolbar-link-popover'
import { SearchAndReplaceToolbar } from './toolbar-search-replace'
import { StyleDropdownMenu } from './toolbar-style-dropdown'
import TableDropdownMenu from './toolbar-table-dropdown'

const Toolbar: React.FC = () => {
	const { t } = useTranslation()
	const { editor } = useEditorContext()
	const scrollRef = useRef<HTMLDivElement>(null)
	const { events } = useScrollOnDrag(scrollRef)
	const editorState = useEditorState({
		editor,
		selector: ({ editor }) => ({
			isBold: editor.isActive('bold'),
			isItalic: editor.isActive('italic'),
			isBlockquote: editor.isActive('blockquote'),
			isUnderline: editor.isActive('underline'),
			isStrike: editor.isActive('strike'),
			isCodeBlock: editor.isActive('codeBlock'),
			isBulletList: editor.isActive('bulletList'),
			isOrderedList: editor.isActive('orderedList'),
			isTaskList: editor.isActive('taskList')
		})
	})

	const scrollLeft = () => {
		if (scrollRef.current) {
			const scrollAmount = scrollRef.current.clientWidth
			scrollRef.current.scrollBy({
				left: -scrollAmount,
				behavior: 'smooth'
			})
		}
	}

	const scrollRight = () => {
		if (scrollRef.current) {
			const scrollAmount = scrollRef.current.clientWidth
			scrollRef.current.scrollBy({
				left: scrollAmount,
				behavior: 'smooth'
			})
		}
	}

	return (
		<Div as='nav' className='flex items-stretch gap-1'>
			<GhostButton
				className='px-2'
				type='button'
				onClick={(e) => {
					e.stopPropagation()
					scrollLeft()
				}}>
				<ChevronLeft size={18} />
			</GhostButton>
			<Div
				className='flex-1 grid auto-cols-auto grid-flow-col h-full cursor-grab items-center gap-x-1 overflow-x-auto scrollbar-none scroll-fade-x p-1.5'
				ref={scrollRef}
				{...events}>
				<SearchAndReplaceToolbar />

				<Separator className='h-6 w-0.5 min-w-0.5 mx-1' orientation='vertical' />
				{/* Undo */}
				<Tooltip message={t('ns_common:actions.undo')} triggerProps={{ asChild: true }}>
					<Button
						className='aspect-square size-8'
						size='icon'
						type='button'
						variant='ghost'
						onClick={() => editor.chain().focus().undo().run()}>
						<Undo2 />
					</Button>
				</Tooltip>
				{/* Redo */}
				<Tooltip message={t('ns_common:actions.redo')} triggerProps={{ asChild: true }}>
					<Button
						className='aspect-square size-8'
						size='icon'
						type='button'
						variant='ghost'
						onClick={() => editor.chain().focus().redo().run()}>
						<Redo2 />
					</Button>
				</Tooltip>

				<Separator className='h-6 w-0.5 min-w-0.5 mx-1' orientation='vertical' />
				{/* Change style */}
				<StyleDropdownMenu />

				{/* Change font size */}
				<Tooltip message={t('ns_common:editor.font_size')} triggerProps={{ asChild: true }}>
					<FontSizeInput />
				</Tooltip>

				<Separator className='h-6 w-0.5 min-w-0.5 mx-1' orientation='vertical' />
				<AlignmentDropdownMenu />

				{/* Toggle bold */}
				<Tooltip message={t('ns_common:editor.bold')} triggerProps={{ asChild: true }}>
					<Button
						aria-pressed={editorState.isBold}
						className={cn('aria-pressed:bg-accent aria-pressed:text-accent-foreground aspect-square size-8')}
						size='icon'
						type='button'
						variant='ghost'
						onClick={() => editor.chain().focus().toggleBold().run()}>
						<Bold />
					</Button>
				</Tooltip>

				{/* Toggle italic */}
				<Tooltip message={t('ns_common:editor.italic')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isItalic
						})}
						onClick={() => editor.chain().focus().toggleItalic().run()}>
						<Italic />
					</Button>
				</Tooltip>

				{/* Toggle quote */}
				<Tooltip message={t('ns_common:editor.blockquote')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isBlockquote
						})}
						onClick={() => editor.chain().focus().toggleBlockquote().run()}>
						<Quote size={14} />
					</Button>
				</Tooltip>

				{/* Toggle underline */}
				<Tooltip message={t('ns_common:editor.underline')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isUnderline
						})}
						onClick={() => editor.commands.toggleUnderline()}>
						<Underline />
					</Button>
				</Tooltip>

				{/* Toggle code block */}
				<Tooltip message={t('ns_common:editor.code_block')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isCodeBlock
						})}
						onClick={() => editor.commands.toggleCodeBlock()}>
						<Code />
					</Button>
				</Tooltip>

				{/* Toggle strike linethough */}
				<Tooltip message={t('ns_common:editor.strikethrough')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isStrike
						})}
						onClick={() => editor.chain().focus().toggleStrike().run()}>
						<Strikethrough className='h-4 w-4' />
					</Button>
				</Tooltip>

				<Separator className='h-6 w-0.5 min-w-0.5 mx-1' orientation='vertical' />

				{/* Text color and highlight */}
				<ToolbarColorPicker icon={Baseline} label={t('ns_common:editor.text_color')} type='textStyle' />
				<ToolbarColorPicker icon={Highlighter} label={t('ns_common:editor.highlight')} type='highlight' />

				<Separator className='h-6 w-0.5 min-w-0.5 mx-1' orientation='vertical' />

				{/* Toggle ordered list */}
				<Tooltip message={t('ns_common:editor.ordered_list')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isOrderedList
						})}
						onClick={() => editor.chain().focus().toggleOrderedList().run()}>
						<ListOrdered size={20} />
					</Button>
				</Tooltip>

				{/* Toggle bullet list */}
				<Tooltip message={t('ns_common:editor.bullet_list')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isBulletList
						})}
						onClick={() => editor.chain().focus().toggleBulletList().run()}>
						<List size={18} />
					</Button>
				</Tooltip>
				{/* Toggle task list */}
				<Tooltip message={t('ns_common:editor.task_list')} triggerProps={{ asChild: true }}>
					<Button
						size='icon'
						type='button'
						variant='ghost'
						className={cn('aspect-square size-8', {
							'bg-accent text-accent-foreground': editorState.isTaskList
						})}
						onClick={() => editor.chain().focus().toggleTaskList().run()}>
						<ListTodo size={18} />
					</Button>
				</Tooltip>

				{/* Horizontal ruler */}
				<Tooltip message={t('ns_common:editor.separator')} triggerProps={{ asChild: true }}>
					<Button
						className='aspect-square size-8'
						size='icon'
						type='button'
						variant='ghost'
						onClick={() => editor.commands.setHorizontalRule()}>
						<PencilLine />
					</Button>
				</Tooltip>
				<LinkPopover />
				<ImageDropdown />
				<TableDropdownMenu />
			</Div>
			<GhostButton
				className='px-2'
				type='button'
				onClick={(e) => {
					e.stopPropagation()
					scrollRight()
				}}>
				<ChevronRight size={18} />
			</GhostButton>
		</Div>
	)
}

export default Toolbar
