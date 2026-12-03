import type { Editor } from '@tiptap/react'
import { FoldHorizontal, Plus, Trash2, UnfoldHorizontal } from 'lucide-react'
import React, { Fragment, useMemo } from 'react'

import { ContextMenuItem, ContextMenuSeparator } from '@components/ui/context-menu'

const TableContextMenuItems: React.FC<{ editor: Editor }> = ({ editor }) => {
	const canSplitMergedCell = useMemo(() => {
		const cellAttributes = editor.getAttributes('tableCell')
		const cellHeadAttributes = editor.getAttributes('tableHeader')
		return (
			cellAttributes?.colspan > 1 ||
			cellAttributes?.rowspan > 1 ||
			cellHeadAttributes?.colspan > 1 ||
			cellHeadAttributes?.rowspan > 1
		)
	}, [editor])

	const canMergeCell = useMemo(() => !editor.isDestroyed && editor.state.selection.ranges.length > 1, [editor])

	return (
		<Fragment>
			<ContextMenuSeparator />
			<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.addRowBefore()}>
				<Plus />
				Chèn hàng bên trên
			</ContextMenuItem>
			<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.addRowAfter()}>
				<Plus />
				Chèn hàng bên dưới
			</ContextMenuItem>
			<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.addColumnBefore()}>
				<Plus />
				Chèn cột bên trái
			</ContextMenuItem>
			<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.addColumnAfter()}>
				<Plus />
				Chèn cột bên phải
			</ContextMenuItem>
			<ContextMenuSeparator />
			<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.deleteRow()}>
				<Trash2 />
				Xóa hàng
			</ContextMenuItem>
			<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.deleteColumn()}>
				<Trash2 />
				Xóa cột
			</ContextMenuItem>
			<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.deleteTable()}>
				<Trash2 />
				Xóa bảng
			</ContextMenuItem>
			{(canMergeCell || canSplitMergedCell) && <ContextMenuSeparator />}
			{canMergeCell && (
				<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.mergeCells()}>
					<FoldHorizontal />
					Hợp nhất ô
				</ContextMenuItem>
			)}
			{canSplitMergedCell && (
				<ContextMenuItem className='gap-x-2' onClick={() => editor.commands.splitCell()}>
					<UnfoldHorizontal />
					Hủy hợp nhất ô
				</ContextMenuItem>
			)}
		</Fragment>
	)
}

export default TableContextMenuItems
