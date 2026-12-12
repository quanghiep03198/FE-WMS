import { useInViewport } from 'ahooks'
import { useMemo, useRef } from 'react'
import tw from 'tailwind-styled-components'

import { Div } from '@components/customs/div'
import { Typography, typographyVariants } from '@components/customs/typography'
import type { LogoItem } from '@components/motions/logo-loop'
import LogoLoop from '@components/motions/logo-loop'
import SplitText from '@components/motions/split-text'
import useTheme from '@hooks/use-theme'
import { usePageContext } from '../contexts/page-context'

const LogoCloud: React.FC = () => {
	const ref = useRef<HTMLDivElement>(null)
	const { theme } = useTheme()
	const pageContext = usePageContext()
	const [inViewport] = useInViewport(ref, {
		root: () => pageContext?.contentScrollRef?.current,
		threshold: 0.5
	})

	const logos: LogoItem[] = useMemo(
		() => [
			{
				src: '/react.svg',
				alt: 'React',
				href: 'https://react.dev/',
				title: 'React'
			},
			{
				src: theme === 'dark' ? '/tanstack-white.svg' : '/tanstack-black.svg',
				alt: 'Tanstack',
				href: 'https://tanstack.com/',
				title: 'TanStack'
			},
			{
				src: '/vite.svg',
				alt: 'Vite',
				href: 'https://vitejs.dev/',
				title: 'Vite'
			},
			{
				src: '/tailwindcss.svg',
				alt: 'Tailwind CSS',
				href: 'https://tailwindcss.com/',
				title: 'Tailwind CSS'
			},
			{
				src: '/nest.svg',
				alt: 'NestJS',
				href: 'https://nestjs.com/',
				title: 'NestJS'
			},
			{
				src: '/mongodb.svg',
				alt: 'MongoDB',
				href: 'https://www.mongodb.com/',
				title: 'MongoDB'
			},
			{
				src: '/sql-server.svg',
				alt: 'MSSQL',
				href: 'https://www.microsoft.com/en-us/sql-server',
				title: 'SQL Server'
			},
			{
				src: '/redis.svg',
				alt: 'Redis',
				href: 'https://redis.io/',
				title: 'Redis'
			},
			{
				src: '/mosquitto.png',
				alt: 'Mosquitto',
				href: 'https://mosquitto.org/',
				title: 'Mosquitto'
			},
			{
				src: '/sentry.svg',
				alt: 'Sentry',
				href: 'https://sentry.io/',
				title: 'Sentry'
			},
			{
				src: '/prometheus.svg',
				alt: 'Prometheus',
				href: 'https://prometheus.io/',
				title: 'Prometheus'
			},
			{
				src: '/grafana.svg',
				alt: 'Grafana',
				href: 'https://grafana.com/',
				title: 'Grafana'
			}
		],
		[theme]
	)

	return (
		<Section
			// as='section'
			// className='from-accent/40 animate-in fade-in-0 slide-in-from-bottom-4 relative w-full bg-linear-to-t to-transparent to-30% duration-700 sm:px-2 py-10'
			id='logo-cloud'
			ref={ref}
			style={{
				animationFillMode: 'both',
				animationPlayState: inViewport ? 'running' : 'paused'
			}}>
			<Div className='xxl:max-w-8xl relative z-10 mx-auto flex justify-center w-full max-w-7xl flex-col flex-wrap items-center text-center'>
				<SplitText
					className={typographyVariants({ variant: 'h1', className: 'mt-4 mb-6' })}
					delay={50}
					duration={0.5}
					effect='blur'
					hoverEffect='none'
					loop={false}
					mask={false}
					rootMargin='-100px'
					splitType='chars'
					staggerFrom='start'
					tag='h1'
					text='Developed with trusted technologies'
					textAlign='center'
					threshold={0.1}
					trigger={inViewport ? 'load' : undefined}
				/>
				<Typography className='text-pretty xl:text-lg'>
					We use the latest and most reliable technologies to build i-WMS, ensuring a robust and scalable solution.
				</Typography>
				<LogoLoop
					ariaLabel='Technology partners'
					className='max-w-4xl mt-6'
					direction='left'
					gap={56}
					hoverSpeed={0}
					labels='hover'
					logoHeight={48}
					logos={logos}
					scaleOnHover={true}
					speed={100}
				/>
			</Div>
		</Section>
	)
}

const Section: React.FC<React.ComponentProps<'section'>> = tw.section`
	relative animate-in fade-in-0 z-20 slide-in-from-bottom-4 w-full duration-700 sm:px-2 py-10 place-content-center

	before:absolute 
	before:inset-0 
	before:-z-10
	before:-translate-y-px 
	before:bg-[conic-gradient(from_100deg_at_50%_50%,transparent_90deg,var(--accent)_180deg,var(--success)_270deg,transparent_0.94turn)] 
	before:content-[""]
	
	after:absolute 
	after:inset-0 
	after:z-0
	after:bg-background
`

export default LogoCloud
