import type { Editor } from '@tiptap/react'
import { ClipboardPaste, ClipboardX, Copy, Scissors } from 'lucide-react'
import { Fragment, useEffect, useState } from 'react'

import { ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut } from '@components/ui/context-menu'

const getCopiedData = async () => {
	try {
		const clipboardItems = await navigator.clipboard.read()
		const type = clipboardItems[0].types.includes('text/html') ? 'text/html' : 'text/plain'
		return await (await clipboardItems[0].getType(type)).text()
	} catch {
		return null
	}
}

const CommonContextMenuItems: React.FC<{ editor: Editor }> = ({ editor }) => {
	const [canPaste, setCanPaste] = useState<boolean>(false)

	useEffect(() => {
		getCopiedData().then((data) => {
			setCanPaste(Boolean(data))
		})
	}, [navigator.clipboard])

	return (
		<Fragment>
			<ContextMenuItem
				className='gap-x-2'
				disabled={editor.view.state.selection.empty}
				onClick={() => document.execCommand('copy')}>
				<Copy /> Copy
				<ContextMenuShortcut>⌘+c</ContextMenuShortcut>
			</ContextMenuItem>
			<ContextMenuItem
				className='gap-x-2'
				disabled={editor.view.state.selection.empty}
				onClick={() => document.execCommand('cut')}>
				<Scissors /> Cut
				<ContextMenuShortcut>⌘+x</ContextMenuShortcut>
			</ContextMenuItem>
			<ContextMenuSeparator />
			<ContextMenuItem
				className='gap-x-2'
				disabled={!canPaste}
				onClick={async () => {
					const coppiedData = await getCopiedData()
					if (coppiedData) editor.commands.insertContentAt(editor.state.selection.anchor, coppiedData)
				}}>
				<ClipboardPaste />
				Dán
				<ContextMenuShortcut>⌘+v</ContextMenuShortcut>
			</ContextMenuItem>
			<ContextMenuItem
				className='flex gap-x-2 whitespace-nowrap'
				disabled={!canPaste}
				onClick={async () => {
					const copiedData = await navigator.clipboard.readText()
					editor.commands.insertContentAt(editor.state.selection.anchor, copiedData)
				}}>
				<ClipboardX />
				Dán và không áp dụng định dạng
				<ContextMenuShortcut>⌘+⇧+v</ContextMenuShortcut>
			</ContextMenuItem>
		</Fragment>
	)
}

export default CommonContextMenuItems
