// components/install-pwa-dialog.tsx
import { useState } from 'react'

import { Button, buttonVariants } from '@components/ui/button'
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle
} from '@components/ui/dialog'
import { Separator } from '@components/ui/separator'
import { usePwaInstall } from '@hooks/use-pwa-install'

const FEATURES = [
	'Realtime RFID tracking',
	'IoT integration',
	'Smart workflow',
	'Data analytics',
	'Multi-language Support'
]

export function InstallPwaDialog() {
	const { isInstallable, isInstalled, promptInstall } = usePwaInstall()
	const [open, setOpen] = useState(false)

	if (!isInstallable || isInstalled) return null

	const handleInstall = async () => {
		const outcome = await promptInstall()
		if (outcome === 'accepted') setOpen(false)
	}

	return (
		<>
			<Button
				className='text-muted-foreground text-sm transition-[colors,opacity] duration-500 hover:text-(--primary-alt) hover:no-underline hover:opacity-80'
				variant='link'
				onClick={() => setOpen(true)}>
				Install
			</Button>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent className='max-w-xl overflow-hidden'>
					<DialogHeader>
						<DialogTitle>Installation</DialogTitle>
						<DialogDescription>
							Install the i-WMS Progressive Web App to enhance your warehouse management experience with
							real-time tracking, IoT integration, and smart workflow features.
						</DialogDescription>
					</DialogHeader>
					<Separator />
					<article className='prose-img:m-0 prose prose-h4:first:m-0'>
						<img alt='logo' className='float-right clear-both m-0! size-44' src='/pwa-192x192.png' />
						<section>
							<h4>Key Features</h4>
							<ul className='text-muted-foreground list-inside list-disc space-y-1 text-sm'>
								{FEATURES.map((f) => (
									<li key={f}>{f}</li>
								))}
							</ul>
						</section>
						<section>
							<h4 className='font-semibold'>Description</h4>
							<p className='text-muted-foreground text-sm'>
								Warehouse Management System (WMS) is a comprehensive software solution designed to optimize and
								streamline warehouse operations. It provides real-time tracking of inventory, efficient order
								processing, and seamless integration with RFID technology for accurate asset management. With
								low latency synchronization and cross-platform compatibility, WMS enhances productivity and
								ensures smooth workflow in warehouse environments.
							</p>
						</section>
					</article>
					<Separator />
					<DialogFooter>
						<DialogClose className={buttonVariants({ variant: 'secondary' })}>Maybe later</DialogClose>
						<Button onClick={handleInstall}>Install</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	)
}
