'use no memo'

import { useInViewport } from 'ahooks'
import React, { useEffect, useRef, useState } from 'react'

import { cn } from '@common/utils/cn'
import { Separator } from '@components/ui/separator'
import useTheme from '@hooks/use-theme'
import { usePageContext } from '../contexts/page-context'

const ACTIVE_STANDALONE_CUBE_CLASS =
	'translate-y-0 [&_path:first-child]:fill-(--primary-alt) [&_path]:transition-colors [&_path]:delay-700 [&_path]:duration-1000'
const ACTIVE_CLUSTERED_CUBE_CLASS =
	'translate-y-0 [&_path:nth-child(odd)]:fill-(--accent-alt) [&_path]:transition-colors [&_path]:delay-700 [&_path]:duration-1000'
const INACTIVE_CUBE_CLASS = '-translate-y-10 [&_path:nth-child(odd)]:fill-muted'
const ACTIVE_WMS_CARD_CLASS = '-translate-1/3 border-2 opacity-100 shadow-[24px_24px_16px_#0a0a0a98] running'
const INACTIVE_WMS_CARD_CLASS = '-translate-1 opacity-50 shadow-none paused'
const VISIBLE_GLOW_CLASS = 'opacity-100'
const HIDDEN_GLOW_CLASS = 'opacity-0'

const getClusteredConnectionColor = (renderCount: number) => {
	if (renderCount === 1) return 'url(#right-to-left)'
	if (renderCount > 1) return 'var(--primary-alt)'
	return 'var(--border)'
}

const getStandaloneConnectionColor = (renderCount: number) => {
	if (renderCount > 1) return 'var(--accent-alt)'
	if (renderCount === 1) return 'url(#left-to-right)'
	return 'var(--muted)'
}

const AnimatedChip: React.FC = () => {
	const containerRef = useRef<HTMLDivElement>(null)
	const svgRef = useRef<SVGSVGElement>(null)
	const { theme } = useTheme()

	const pageContext = usePageContext()
	const [renderCount, setRenderCount] = useState<number>(0)
	const isAnimated = renderCount > 0
	const clusteredConnectionColor = getClusteredConnectionColor(renderCount)
	const standaloneConnectionColor = getStandaloneConnectionColor(renderCount)
	const [inViewport] = useInViewport(containerRef, {
		root: () => pageContext?.contentScrollRef?.current,
		threshold: 1
	})

	useEffect(() => {
		if (inViewport) {
			svgRef.current?.setCurrentTime(0)
			setRenderCount((prev) => (prev === 0 ? 1 : prev + 1))
		}
	}, [inViewport])

	return (
		<div
			className='group/chip relative container mx-auto w-full sm:w-full sm:max-w-xs sm:zoom-[1.1] md:max-w-162.5 lg:max-w-3xl xl:max-w-3xl'
			ref={containerRef}
			style={
				{
					'--primary-alt': theme === 'dark' ? '#3b82f6' : '#22c55e',
					'--accent-alt': theme === 'dark' ? '#a855f7' : '#ef4444'
				} as React.CSSProperties
			}>
			<svg
				className='w-[inherit]'
				fill='none'
				height='200'
				ref={svgRef}
				viewBox='0 0 650 200'
				width='100%'
				xmlns='http://www.w3.org/2000/svg'>
				<defs>
					<linearGradient id='right-to-left' offset={1}>
						<stop offset={1} stopColor='var(--muted)'>
							<animate
								attributeName='offset'
								begin={1}
								calcMode='spline'
								dur={0.35}
								fill='freeze'
								from={1}
								keySplines='0.45 0.35 1 1'
								to={0}
							/>
						</stop>
						<stop offset={1} stopColor='var(--primary-alt)'>
							<animate
								attributeName='offset'
								begin={1}
								calcMode='spline'
								dur={0.35}
								fill='freeze'
								from={1}
								keySplines='0.45 0.35 1 1'
								to={0}
							/>
						</stop>
					</linearGradient>
					<linearGradient id='left-to-right' offset={0}>
						<stop begin={1.5} offset={0} stopColor='var(--accent-alt)'>
							<animate
								attributeName='offset'
								begin={1}
								calcMode='spline'
								dur={0.35}
								fill='freeze'
								from={0}
								keySplines='0.45 0.35 1 1'
								to={1}
							/>
						</stop>
						<stop offset={0} stopColor='var(--border)'>
							<animate
								attributeName='offset'
								begin={1}
								calcMode='spline'
								dur={0.35}
								fill='freeze'
								from={0}
								keySplines='0.45 0.35 1 1'
								to={1}
							/>
						</stop>
					</linearGradient>
				</defs>
				<g className='sm:w-full'>
					{/* Standalone */}
					<g className='standalone-chip__base relative'>
						<rect
							className='fill-neutral-100 dark:fill-neutral-800'
							height='35.0923'
							rx='5.87331'
							transform='matrix(-0.845602 0.533814 -0.895247 -0.44557 611.937 102.855)'
							width='35.0955'
						/>
						<rect
							className='stroke-neutral-200 dark:stroke-neutral-700'
							height='35.0923'
							rx='5.87331'
							strokeOpacity='0.4'
							strokeWidth='4'
							transform='matrix(-0.845602 0.533814 -0.895247 -0.44557 611.937 102.855)'
							width='35.0955'
						/>
					</g>
					<g
						className={cn(
							'standalone-cube animate-in slide-in-from-top-0 delay-150 duration-300 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] will-change-transform',
							isAnimated ? ACTIVE_STANDALONE_CUBE_CLASS : INACTIVE_CUBE_CLASS
						)}>
						<path
							d='M573.798 105.165L573.684 96.2398L581.79 90.9291L590.029 96.0306L590.143 104.956L582.027 109.523L573.798 105.165Z'
							stroke='var(--border)'
						/>
						<path
							d='M573.798 105.165L573.684 96.2398L581.79 90.9291L590.029 96.0306L590.143 104.956L582.027 109.523L573.798 105.165Z'
							fill='white'
							fillOpacity='0.5'
						/>
					</g>
					<path
						className='clustered-chip__connection'
						clipRule='evenodd'
						d='M440.083 64.7972L456.9 53.3972C463.204 49.4177 473.724 48.8842 480.397 52.2055L565 94.5L562.717 95.9411L478.114 53.6466C472.776 50.9895 464.359 51.4164 459.316 54.6L442.5 66L440.083 64.7972Z'
						fill={clusteredConnectionColor}
						fillRule='evenodd'
						stroke={clusteredConnectionColor}
						strokeWidth='1.2'
					/>
					<path
						className='standalone-chip__connection animate-in duration-500'
						clipRule='evenodd'
						d='M270 130L230.567 154.669C224.263 158.648 213.743 159.182 207.07 155.86L122.717 113.941L125 112.5L209.353 154.419C214.691 157.076 223.108 156.65 228.151 153.466L267.583 128.797L270 130Z'
						fill={standaloneConnectionColor}
						fillRule='evenodd'
						stroke={standaloneConnectionColor}
						strokeDashoffset={0}
						strokeWidth='1.2'
					/>
					{/* Clustered */}
					<g className='clustered-chip__base'>
						<rect
							className='sm:zoom-in-110 fill-neutral-100 dark:fill-neutral-800'
							height='35.0923'
							rx='5.87331'
							shapeRendering='crispEdges'
							transform='matrix(0.845602 -0.533814 0.895247 0.44557 76.1337 105.512)'
							width='35.0955'
						/>
						<rect
							className='stroke-neutral-200 dark:stroke-neutral-700'
							height='35.0923'
							rx='5.87331'
							shapeRendering='crispEdges'
							strokeOpacity='0.4'
							strokeWidth='4.39073'
							transform='matrix(0.845602 -0.533814 0.895247 0.44557 76.1337 105.512)'
							width='35.0955'
						/>
						<rect
							height='152.647'
							rx='11.4823'
							stroke='url(#gradient-vite-chip-right-specular)'
							strokeWidth='1.2'
							transform='matrix(0.895247 0.44557 -0.845602 0.533814 330.028 12.7942)'
							width='152.647'
							x='-0.0335319'
							y='-0.661506'
						/>
						<rect
							height='152.647'
							rx='11.4823'
							stroke='url(#gradient-vite-chip-left-specular)'
							strokeOpacity='0.1'
							strokeWidth='1.2'
							transform='matrix(0.895247 0.44557 -0.845602 0.533814 330.028 12.7942)'
							width='152.647'
							x='-0.0335319'
							y='-0.661506'
						/>
					</g>
					<g
						className={cn(
							'clustered-cube animate-in slide-in-from-top-0 delay-150 duration-300 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] will-change-transform',
							isAnimated ? ACTIVE_CLUSTERED_CUBE_CLASS : INACTIVE_CUBE_CLASS
						)}>
						<path
							d='M99.902 97.3307L99.7304 90.3097L106.066 86.0571L112.601 89.995L112.773 97.016L106.423 100.684L99.902 97.3307Z'
							fill='var(--muted)'
							stroke='var(--border)'
						/>
						<path
							d='M99.902 97.3307L99.7304 90.3097L106.066 86.0571L112.601 89.995L112.773 97.016L106.423 100.684L99.902 97.3307Z'
							fill='white'
							fillOpacity='0.5'
						/>
						<path
							d='M110.272 103.431L110.1 96.4099L116.435 92.1574L122.971 96.0953L123.143 103.116L116.793 106.784L110.272 103.431Z'
							fill='var(--muted)'
							stroke='var(--border)'
						/>
						<path
							d='M110.272 103.431L110.1 96.4099L116.435 92.1574L122.971 96.0953L123.143 103.116L116.793 106.784L110.272 103.431Z'
							fill='white'
							fillOpacity='0.5'
						/>
						<path
							d='M89.6627 103.976L89.491 96.9545L95.8263 92.7019L102.362 96.6398L102.533 103.661L96.1839 107.328L89.6627 103.976Z'
							fill='var(--muted)'
							stroke='var(--border)'
						/>
						<path
							d='M89.6627 103.976L89.491 96.9545L95.8263 92.7019L102.362 96.6398L102.533 103.661L96.1839 107.328L89.6627 103.976Z'
							fill='white'
							fillOpacity='0.5'
						/>
						<path
							d='M99.4817 109.323L99.31 102.302L105.645 98.0495L112.181 101.987L112.352 109.008L106.003 112.676L99.4817 109.323Z'
							fill='var(--muted)'
							stroke='var(--border)'
						/>
						<path
							d='M99.4817 109.323L99.31 102.302L105.645 98.0495L112.181 101.987L112.352 109.008L106.003 112.676L99.4817 109.323Z'
							fill='white'
							fillOpacity='0.5'
						/>
					</g>
				</g>
			</svg>
			<div
				className={cn(
					'absolute top-1/2 z-20 flex aspect-square w-full items-center justify-center rounded-xl border-2 border-neutral-200 sm:rounded-md dark:border-neutral-700',
					'from-background to-accent left-[calc(50%+2.5rem)] bg-linear-to-br to-30%',
					'sm:left-[calc(50%+6px)] sm:zoom-[0.85] @xs:max-w-24 @sm:max-w-24!',
					'md:left-[calc(50%+0.5rem)] md:min-w-52! @[520px]:zoom-[0.85] @[620px]:zoom-[1]',
					'lg:left-[calc(50%+1rem)] lg:min-w-52!',
					'xxl:min-w-44! xl:left-[calc(50%+1rem)] xl:min-w-40!'
				)}
				style={{
					transform: 'translate(-50%,-50%) rotateX(50deg) rotateY(-5deg) rotateZ(44deg)',
					boxShadow: '16px 16px 24px #0a0a0a80'
				}}>
				<div className='relative grid h-full w-full flex-1 place-content-center'>
					<div
						className={cn(
							'bg-primary text-primary-foreground flex aspect-square size-18 flex-col items-center justify-center gap-y-6 xl:gap-y-4 rounded-lg p-4 xl:p-2 delay-1000 select-none sm:size-10 sm:gap-y-2 sm:rounded-sm sm:px-1 sm:py-2 sm:text-lg md:p-4',
							'animate-in slide-in-from-bottom-0 delay-[1350ms] transition-transform will-change-transform duration-300 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)]',
							isAnimated ? ACTIVE_WMS_CARD_CLASS : INACTIVE_WMS_CARD_CLASS
						)}>
						<span className='font-jetbrains h-6 text-center text-xl font-semibold tracking-wider transition-none duration-0 sm:text-xs md:text-2xl xl:text-xl'>
							WMS
						</span>
						<Separator className='bg-primary-foreground h-1 w-full sm:h-0.5 md:h-1 lg:h-1' />
					</div>
				</div>
			</div>
			<div
				className={cn(
					'xxl:size-32 xxl:blur-[80px] absolute top-1/2 left-[7%] z-[-1] size-20 -translate-y-1/2 rounded-full bg-(--accent-alt) opacity-0 blur-3xl will-change-[opacity] sm:size-18 sm:blur-2xl md:size-28 lg:size-32 lg:blur-[80px] xl:size-24',
					'transition-opacity delay-700 duration-500 ease-out',
					isAnimated ? VISIBLE_GLOW_CLASS : HIDDEN_GLOW_CLASS
				)}
			/>
			<div
				className={cn(
					'xxl:size-32 xxl:blur-[80px] absolute top-1/2 right-[7%] z-[-1] size-20 -translate-y-1/2 rounded-full bg-(--primary-alt) opacity-0 blur-3xl will-change-[opacity] sm:size-18 sm:blur-2xl md:size-28 lg:size-32 lg:blur-[80px] xl:size-24',
					'transition-opacity delay-700 duration-500 ease-out',
					isAnimated ? VISIBLE_GLOW_CLASS : HIDDEN_GLOW_CLASS
				)}
			/>
		</div>
	)
}

export default AnimatedChip
