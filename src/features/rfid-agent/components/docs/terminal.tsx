import { Copy, CopyCheck, Terminal as TerminalIcon } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { Tooltip } from '@components/customs/tooltip'
import { Typography } from '@components/customs/typography'
import useCopyToClipboard from '@hooks/use-copy-to-clipboard'

type TerminalProps = {
	command: string
	tabTitle?: string
	tabIcon?: LucideIcon
} & React.ComponentProps<'div'>

const Terminal: React.FC<TerminalProps> = ({
	command,
	tabIcon: TabIcon = TerminalIcon,
	tabTitle = 'CMD',
	children,
	className,
	...props
}) => {
	const [copy, { isCoppied }] = useCopyToClipboard()
	const { t } = useTranslation()

	return (
		<div
			className={cn('divide-border bg-accent/50 text-accent-foreground divide-y rounded-md', className)}
			{...props}>
			<div className='flex items-center justify-between p-3'>
				<Typography className='inline-flex items-center gap-x-2 font-medium' variant='small'>
					<TabIcon /> {tabTitle}
				</Typography>
				<Tooltip message={t('ns_common:editor.copy')} triggerProps={{ asChild: true }}>
					<button onClick={() => copy(command.trim().replaceAll('\t', ''), { message: 'Copied' })}>
						{isCoppied ? <CopyCheck /> : <Copy />}
					</button>
				</Tooltip>
			</div>
			<div className='font-jetbrains p-3 text-sm leading-relaxed'>{children}</div>
		</div>
	)
}

export default Terminal
