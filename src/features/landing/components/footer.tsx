import { Link } from '@tanstack/react-router'

import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { ThemeSwitcher } from '@components/shared/theme-switcher'

const Footer: React.FC = () => {
	return (
		<Div as='footer' className='bg-background relative border-t px-6 z-20'>
			<Div className='xxl:max-w-8xl mx-auto max-w-7xl divide-y'>
				<Div className='flex flex-wrap items-start gap-y-10 py-12'>
					<Div className='basis-1/4 space-y-4 sm:basis-full md:basis-1/3'>
						<Typography className='text-lg font-semibold'>Solutions</Typography>
						<ul className='space-y-2'>
							<li>Analytics</li>
							<li>Automation</li>
							<li>RFID</li>
							<li>Insight</li>
						</ul>
					</Div>
					<Div className='basis-1/4 space-y-4 sm:basis-full md:basis-1/3'>
						<Typography className='text-lg font-semibold'>Support</Typography>
						<ul className='space-y-2'>
							<li>Technical</li>
							<li>Report bug</li>
							<li>Connection</li>
							<li>Accessibility</li>
						</ul>
					</Div>
					<Div className='basis-1/4 space-y-4 sm:basis-full md:basis-1/3'>
						<Typography className='text-lg font-semibold'>Legal</Typography>
						<ul className='space-y-2'>
							<li>Terms of service</li>
							<li>Privacy policy</li>
							<li>License</li>
						</ul>
					</Div>
					<Div className='basis-1/4 space-y-4 sm:basis-full md:basis-1/3'>
						<Typography className='text-lg font-semibold'>RFID Agent</Typography>
						<ul className='space-y-2'>
							<li>
								<Link hash='rfid-agent-introduction' to='/rfid-agent-documentation'>
									About
								</Link>
							</li>
							<li>
								<Link hash='rfid-agent-installation' to='/rfid-agent-documentation'>
									Installation
								</Link>
							</li>
							<li>
								<Link hash='faq-common-question' to='/rfid-agent-documentation'>
									Common issues
								</Link>
							</li>
						</ul>
					</Div>
				</Div>

				<Div className='flex items-center justify-between gap-6 py-6 sm:flex-col'>
					<ThemeSwitcher />
					<Typography variant='small'>
						© {new Date().getFullYear()} GreenLand, Inc. All rights reserved.
					</Typography>
					<a
						className='text-muted-foreground inline-flex items-center gap-x-2 text-sm'
						href='https://github.com/quanghiep03198'>
						<svg
							className='bi bi-github'
							fill='currentColor'
							height='24'
							viewBox='0 0 16 16'
							width='24'
							xmlns='http://www.w3.org/2000/svg'>
							<path d='M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8' />
						</svg>
						{/* Developed by @quanghiep03198 */}
					</a>
				</Div>
			</Div>
		</Div>
	)
}

export default Footer
