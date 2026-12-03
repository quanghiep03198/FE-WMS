import { ArrowUpRight, Menu } from 'lucide-react'

import { GithubIcon } from '@components/icons/github-icon'
import { ThemeSwitcher } from '@components/shared/theme-switcher'
import ThemeToggle from '@components/shared/theme-toggle'
import { Button } from '@components/ui/button'
import { useSidebar } from '@components/ui/sidebar'
import useMediaQuery from '@hooks/use-media-query'
import SearchDialog from './search-dialog'

const GithubLinkButton: React.FC = () => {
	const isSmallScreen = useMediaQuery('(min-width: 320px) and (max-width: 1023px)')
	return (
		<a className='flex h-full items-center gap-x-2 font-medium' href='https://github.com/quanghiep03198/rfid-agent'>
			<GithubIcon height={24} width={24} />
			{!isSmallScreen && (
				<>
					<span>Github</span>
					<ArrowUpRight />
				</>
			)}
		</a>
	)
}

const NavHeader: React.FC = () => {
	const isLargeScreen = useMediaQuery('(min-width: 1024px)')
	const { toggleSidebar } = useSidebar()

	return (
		<header className='bg-background/80 flex h-14 items-center justify-between border-b px-6 py-2 backdrop-blur-sm sm:px-4'>
			<nav className='flex items-center gap-x-2'>
				{!isLargeScreen && (
					<Button size='icon' variant='ghost' onClick={() => toggleSidebar()}>
						<Menu />
					</Button>
				)}
				{isLargeScreen && <GithubLinkButton />}
			</nav>

			<nav className='ml-auto'>
				<ul className='flex flex-1 items-center gap-x-3 sm:gap-x-2'>
					<li>
						<SearchDialog />
					</li>
					{/* <li className='min-w-36 basis-36 sm:min-w-fit md:min-w-fit'>
						{!isLargeScreen ? <LanguageDropdown /> : <LanguageSelect />}
					</li> */}
					<li>{!isLargeScreen ? <ThemeToggle /> : <ThemeSwitcher />}</li>
					{!isLargeScreen && (
						<li>
							<GithubLinkButton />
						</li>
					)}
				</ul>
			</nav>
		</header>
	)
}

export default NavHeader
