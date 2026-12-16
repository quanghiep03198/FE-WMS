import { useInViewport } from 'ahooks'
import { Globe, MapPin } from 'lucide-react'
import React, { useRef } from 'react'
import tw from 'tailwind-styled-components'

import { typographyVariants } from '@components/customs/typography'
import SplitText from '@components/motions/split-text'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@components/ui/hover-card'
import { usePageContext } from '../contexts/page-context'

const DeploymentGlobe: React.FC = () => {
	const ref = useRef<HTMLDivElement>(null)
	const pageContext = usePageContext()
	const [inViewport] = useInViewport(ref, {
		root: () => pageContext?.contentScrollRef?.current,
		threshold: 0.5
	})

	return (
		<div
			className='relative inset-0 mx-auto aspect-978/678 w-full max-w-2xl xl:max-w-3xl xl:translate-y-12'
			ref={ref}>
			<div className='group bg-card absolute top-[5%] left-[calc(50%+0.5rem)] z-20 flex min-w-56 -translate-x-1/2 whitespace-nowrap shadow-2xl transition-colors duration-200 sm:top-0'>
				<GradientBorderBox>
					<Globe className='relative z-20' size={18} stroke='var(--muted-foreground)' />
					<SplitText
						delay={50}
						duration={0.1}
						effect='fade'
						hoverEffect='none'
						loop={false}
						mask={false}
						rootMargin='-100px'
						splitType='chars'
						staggerFrom='start'
						tag='span'
						text='Available in 2 regions'
						textAlign='left'
						threshold={0.1}
						trigger={inViewport ? 'load' : undefined}
						className={typographyVariants({
							className:
								'relative z-20 text-foreground align-middle text-xs leading-relaxed font-jetbrains! sm:text-[10px] tracking-wider'
						})}
					/>
				</GradientBorderBox>
			</div>
			<svg
				className='data-[viewport=visible]:running data-[viewport=invisible]:paused absolute animate-[fade-in_1s_cubic-bezier(.25,.25,0,1)_1.5s_both]'
				data-viewport={inViewport ? 'visible' : 'invisible'}
				fill='none'
				height='100%'
				id='svg1'
				style={{ width: '15.244%', height: '41.24%', left: '38.8%', top: '31.2%' }}
				viewBox='0 0 155 284'
				width='100%'
				xmlns='http://www.w3.org/2000/svg'>
				<path
					d='M.797 283.216c14.605-22.693 64.498-78.738 87.739-104.396-22.406-17.823-47.852-46.354-57.983-58.555 36.536-29.153 96.735-65.699 122.267-80.327-6.727-8.041-21.226-27.282-26.518-39.053'
					stroke='url(#lg-svg1)'
					strokeWidth='1.396'></path>
				<defs>
					<linearGradient gradientUnits='userSpaceOnUse' id='lg-svg1' x1='100%' x2='100%' y1='-20%' y2='130%'>
						<stop offset='0' stopColor='var(--foreground)' stopOpacity='0'></stop>
						<stop offset='0.5' stopColor='var(--foreground)' stopOpacity='0.6'></stop>
						<stop offset='1' stopColor='var(--foreground)' stopOpacity='0'></stop>
					</linearGradient>
				</defs>
			</svg>
			<svg
				className='data-[viewport=visible]:running data-[viewport=invisible]:paused absolute animate-[fade-in_1s_cubic-bezier(.25,.25,0,1)_1.5s_both]'
				data-viewport={inViewport ? 'visible' : 'invisible'}
				fill='none'
				height='100%'
				id='svg2'
				style={{ width: '27.458%', height: '34.045%', left: '50.8%', top: '31.4%' }}
				viewBox='0 0 272 235'
				width='100%'
				xmlns='http://www.w3.org/2000/svg'>
				<path
					d='M271.749 233.614C215.075 230.474 159.599 210.964 138.945 201.602C144.38 186.681 156.517 152.612 161.587 135.71C126.058 122.39 44.25 76.75 1.25 0.75'
					stroke='url(#lg-svg2)'
					strokeWidth='1.396'></path>
				<defs>
					<linearGradient gradientUnits='userSpaceOnUse' id='lg-svg2' x1='100%' x2='100%' y1='-20%' y2='130%'>
						<stop offset='0' stopColor='var(--foreground)' stopOpacity='0'></stop>
						<stop offset='0.5' stopColor='var(--foreground)' stopOpacity='0.6'></stop>
						<stop offset='1' stopColor='var(--foreground)' stopOpacity='0'></stop>
					</linearGradient>
				</defs>
			</svg>
			<svg
				className='data-[viewport=visible]:running data-[viewport=invisible]:paused absolute animate-[fade-in_1s_cubic-bezier(.25,.25,0,1)_1.5s_both]'
				data-viewport={inViewport ? 'visible' : 'invisible'}
				fill='none'
				height='100%'
				id='svg3'
				style={{ width: '26.687%', height: '20.49%', left: '25.1%', top: '31.4%' }}
				viewBox='0 0 261 144'
				width='100%'
				xmlns='http://www.w3.org/2000/svg'>
				<path
					d='M260.5 1.5C157.75 30.75 67.75 89 1.13281 143.202'
					stroke='url(#lg-svg3)'
					strokeWidth='1.396'></path>
				<defs>
					<linearGradient gradientUnits='userSpaceOnUse' id='lg-svg3' x1='100%' x2='100%' y1='-20%' y2='130%'>
						<stop offset='0' stopColor='var(--foreground)' stopOpacity='0'></stop>
						<stop offset='0.5' stopColor='var(--foreground)' stopOpacity='0.6'></stop>
						<stop offset='1' stopColor='var(--foreground)' stopOpacity='0'></stop>
					</linearGradient>
				</defs>
			</svg>
			<div
				className='before:w data-[viewport=visible]:running data-[viewport=invisible]:paused absolute flex h-[3.5%] w-[2.5%] origin-center animate-[fade-in_0.75s_ease-out_1.25s_both] items-center justify-center opacity-0 transition-opacity'
				data-viewport={inViewport ? 'visible' : 'invisible'}
				id='dot1'
				style={{ left: '50%', top: '29.9%' }}>
				<span className='bg-foreground bg-opacity-20 absolute inset-0 h-full w-full rounded-full'></span>
				<span className='bg-foreground bg-opacity-90 absolute h-4/5 w-4/5 animate-[ping_2s_ease-in-out_2s_infinite] rounded-full'></span>
			</div>
			<HoverCard>
				<HoverCardTrigger
					className='data-[viewport=visible]:running data-[viewport=invisible]:paused absolute flex h-[3.5%] w-[2.5%] origin-center animate-[fade-in_0.875s_ease-out_1.75s_both] items-center justify-center opacity-0 transition-opacity'
					data-viewport={inViewport ? 'visible' : 'invisible'}
					id='dot2'
					style={{ left: '24.3%', top: '50.2%' }}>
					<span className='bg-foreground bg-opacity-20 absolute inset-0 rounded-full'></span>
					<span className='bg-foreground bg-opacity-90 absolute h-4/5 w-4/5 animate-[ping_2s_ease-in-out_2s_infinite] rounded-full'></span>
				</HoverCardTrigger>
				<HoverCardContent className='bg-background/50 backdrop-blur-sm'>
					<ul className='space-y-2 text-sm'>
						<li className='grid grid-cols-[1.5rem_auto] items-start gap-x-2'>
							<MapPin size={20} /> 1166 Nguyen Binh Khiem, Dong Hai 2 Ward, Hai An District, Hai Phong City
						</li>
						<li className='grid grid-cols-[1.5rem_auto] items-start gap-x-2'>
							<MapPin size={20} /> Nam Am Village, Tam Cuong Commune, Vinh Bao District, Hai Phong City
						</li>
					</ul>
				</HoverCardContent>
			</HoverCard>
			<HoverCard>
				<HoverCardTrigger
					className='data-[viewport=visible]:running data-[viewport=invisible]:paused absolute flex h-[3.5%] w-[2.5%] origin-center animate-[fade-in_0.875s_ease-out_1.75s_both] items-center justify-center opacity-0 transition-opacity'
					data-viewport={inViewport ? 'visible' : 'invisible'}
					id='dot3'
					style={{ left: '77.8%', top: '63.4%' }}>
					<span className='bg-foreground bg-opacity-20 absolute inset-0 h-full w-full rounded-full'></span>
					<span className='bg-foreground bg-opacity-90 absolute h-4/5 w-4/5 animate-[ping_2s_ease-in-out_2s_infinite] rounded-full'></span>
				</HoverCardTrigger>
				<HoverCardContent className='bg-background/50 bg-opacity-50 backdrop-blur-sm'>
					<ul className='space-y-2 text-sm'>
						<li className='grid grid-cols-[1.5rem_auto] items-start gap-x-2'>
							<MapPin size={20} /> KHRU factory, Phnomphenh, Cambodia
						</li>
					</ul>
				</HoverCardContent>
			</HoverCard>

			<div className='absolute top-[10%] left-[51.15%] h-[20%] w-0.5 overflow-hidden'>
				<span
					className='data-[viewport=visible]:running data-[viewport=invisible]:paused absolute inset-0 h-full w-full origin-center animate-[slide-in_0.25s_ease-out_1s_both] bg-linear-to-t from-current to-transparent'
					data-viewport={inViewport ? 'visible' : 'invisible'}
				/>
			</div>
			<img
				alt='globe wireframe'
				className='h-full w-full'
				data-nimg='1'
				decoding='async'
				fetchPriority='high'
				height='500'
				loading='eager'
				src='/globe.svg'
				style={{ color: 'transparent' }}
				width='500'
			/>
		</div>
	)
}

const GradientBorderBox: React.FC<React.ComponentProps<'div'>> = tw.div`
	relative w-full flex items-center gap-x-2 justify-start px-3 py-2

	before:absolute 
	before:inset-0 
	before:z-0
	before:rounded-md
	before:-translate-y-px 
	before:bg-[conic-gradient(from_100deg_at_50%_50%,var(--accent)_90deg,var(--accent)_180deg,var(--success)_270deg,var(--accent)_0.95turn)] 
	before:content-[""]
	
	after:absolute 
	after:inset-0 
	after:z-10
	after:left-1/2 
	after:top-1/2 
	after:h-[calc(100%-2.5px)] 
	after:w-[calc(100%-2px)] 
	after:-translate-x-1/2 
	after:-translate-y-[calc(50%+0.5px)]
	after:rounded-md 
	after:bg-background 
`

export default DeploymentGlobe
