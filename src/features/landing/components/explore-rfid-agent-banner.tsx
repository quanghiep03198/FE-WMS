import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import { Div } from '@components/customs/div'
import { useGetLatestRelease } from '../../rfid-agent/hooks/use-get-latest-release'

export function ExploreRfidAgentBanner() {
	const { data } = useGetLatestRelease()

	return (
		<Div
			className={
				'bg-accent text-accent-foreground animate-in fade-in-20 slide-in-from-top-full sticky top-0 z-50 p-2 shadow-lg duration-500 transition-transform h-9'
			}>
			<Div className='xxl:max-w-8xl mx-auto flex h-full max-w-7xl items-center justify-center'>
				<Div className='inline-flex flex-wrap items-center gap-x-2 sm:flex-col'>
					<Link
						className='group/link relative inline-flex font-jetbrains text-sm items-center gap-x-1 underline-offset-4'
						to='/rfid-agent'>
						Explore RFID Agent {!!data && data?.tag_name}
						<ArrowRight
							className='translate-x-0 group-hover/link:translate-x-0.5 transition-[transform_colors] duration-200 ease-in-out'
							size={14}
							strokeWidth={2}
						/>
					</Link>
				</Div>
			</Div>
		</Div>
	)
}
