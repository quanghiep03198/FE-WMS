import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP, CustomEase)

// Đúng đường cong easeInOut mặc định của Motion: cubic-bezier(0.42, 0, 0.58, 1)
const motionEaseInOut = CustomEase.create('motionEaseInOut', 'M0,0 C0.42,0 0.58,1 1,1')

const series = (n: number) => Array.from({ length: n }, (_, i) => i)
function Parcel({ x, y, size = 38 }: { x: number; y: number; size?: number }) {
	return (
		<g transform={`translate(${x} ${y}) scale(${size / 38})`}>
			<path d='M0 0l38 19-38 19-38-19Z' fill='#fafafa' />
			<path d='M-38 19L0 38v36l-38-19Z' fill='#dcfce7' />
			<path d='M38 19L0 38v36l38-19Z' fill='#86efac' />
			<path d='M-23 11.5l38 19v12l8-4v-12l-38-19Z' fill='#16a34a' />
			<path d='M-32 34l16 8v10l-16-8Z' fill='white' />
			<path d='M-29 39l10 5m-10-2l6 3' />
		</g>
	)
}

export default function Illustration() {
	const svgRef = useRef<SVGSVGElement>(null)

	useGSAP(
		() => {
			// Chỉ chạy khi người dùng không bật "giảm chuyển động"
			const mm = gsap.matchMedia(svgRef)
			mm.add('(prefers-reduced-motion: no-preference)', () => {
				gsap.utils.toArray<SVGPathElement>('.signal-wave').forEach((wave, i) => {
					gsap.fromTo(
						wave,
						{ opacity: 1 },
						{
							opacity: 0.45,
							duration: 1.4, // nửa chu kỳ 2.8s
							delay: i * 0.35, // chỉ trễ ở lần chạy đầu
							ease: motionEaseInOut,
							repeat: -1,
							yoyo: true
						}
					)
				})
			})
		},
		{ scope: svgRef }
	)

	return (
		<svg
			aria-hidden='true'
			className='drawing w-full'
			fill='none'
			ref={svgRef}
			stroke='#15803d'
			strokeLinejoin='round'
			strokeWidth='1.35'
			viewBox='0 0 560 430'>
			<defs>
				<pattern height='24' id='grid' patternUnits='userSpaceOnUse' width='48'>
					<path d='M0 0L48 24M0 24L48 0' stroke='#bbf7d0' strokeWidth='.8' />
				</pattern>
				<radialGradient id='fade'>
					<stop offset='.48' stopColor='white' />
					<stop offset='1' stopColor='white' stopOpacity='0' />
				</radialGradient>
				<mask id='mask'>
					<ellipse cx='282' cy='245' fill='url(#fade)' rx='310' ry='190' stroke='none' />
				</mask>
				<linearGradient id='green' x2='1' y2='1'>
					<stop stopColor='#4ade80' />
					<stop offset='1' stopColor='#15803d' />
				</linearGradient>
			</defs>
			<path d='M0 0H560V430H0Z' fill='url(#grid)' mask='url(#mask)' stroke='none' />
			<g strokeDasharray='5 5'>
				<path d='M45 245l174 87 250-125-86-43M130 210l-62-31 110-55M323 364l130-65-54-27' />
			</g>
			{[
				[45, 245],
				[130, 210],
				[323, 364],
				[383, 164]
			].map(([x, y]) => (
				<circle cx={x} cy={y} fill='#fafafa' key={x} r='4' />
			))}
			<path d='M114 204l145 73 162-81-147-74Z' fill='#bbf7d0' stroke='none' />
			{/* Warehouse and corrugated roof */}
			<path d='M119 109l137 69v94l-137-69Z' fill='#dcfce7' />
			{series(22).map((i) => (
				<path d={`M${124 + i * 6} ${112 + i * 3}v87`} key={i} stroke='#86efac' strokeWidth='1' />
			))}
			<path d='M256 178l78-78 78 0v94l-156 78Z' fill='#fafafa' />
			<path d='M110 108l84-84 144 72-84 84Z' fill='#86efac' />
			{series(15).map((i) => (
				<path d={`M${116 + i * 9.6} ${111 + i * 4.8}l84-84`} key={i} stroke='#22c55e' />
			))}
			<path d='M194 24h84l144 72h-84Z' fill='#fafafa' />
			<path d='M254 180l84-84h84v7h-81l-87 86Z' fill='#16a34a' />
			<g transform='matrix(1 .5 0 1 135 134)'>
				<rect fill='#16a34a' height='21' width='101' />
				{series(6).map((i) => (
					<path d={`M${4 + i * 16} 4h13v12h-13Z`} fill='#86efac' key={i} stroke='white' />
				))}
			</g>
			<g transform='matrix(1 -.5 0 1 281 197)'>
				<path d='M0 0h75v62H0Z' fill='url(#green)' />
				{series(5).map((i) => (
					<path d={`M0 ${4 * i}h75`} key={i} stroke='#bbf7d0' />
				))}
				<path d='M87 19h28v43H87Z' fill='#bbf7d0' />
				<path d='M92 24h18v13H92Z' fill='white' />
			</g>
			{/* Conveyor and RFID gate */}
			<path d='M276 236l81-40 132 66-81 40Z' fill='#fafafa' />
			{series(21).map((i) => (
				<path d={`M${280 + i * 6} ${238 + i * 3}l80-40`} key={i} stroke='#86efac' strokeWidth='3' />
			))}
			<path d='M276 236l132 66v12l-132-66Z' fill='#86efac' />
			<path d='M408 302l81-40v12l-81 40Z' fill='#16a34a' />
			<path d='M312 266v16l8 4v-16M396 308v14l8 4v-14M477 280v14l8-4v-14' fill='#bbf7d0' />
			<Parcel size={27} x={326} y={173} />
			<path d='M408 222v-78l-87 44v71l9 5v-70l70-35v59Z' fill='#16a34a' />
			<path d='M321 188l87-44 10 5-88 45Z' fill='#86efac' />
			<path d='M418 149v78l-10-5v-68Z' fill='#fafafa' />
			<Parcel size={32} x={421} y={218} />
			<Parcel x={124} y={203} />
			<Parcel x={205} y={244} />
			<Parcel x={126} y={245} />
			<Parcel x={126} y={209} />
			{/* Wireless telemetry */}
			<g strokeLinecap='round' strokeWidth='4' transform='translate(460 103)'>
				<circle fill='#15803d' r='4' />
				{[12, 23, 34].map((r) => (
					<path
						className='signal-wave'
						d={`M${-r * 0.8} ${-r * 0.8}q${r * 0.8} ${-r * 0.75} ${r * 1.6} 0`}
						key={r}
					/>
				))}
			</g>
			<path d='M460 113v48l-45 23M83 215v-78l41-21' strokeDasharray='4 4' />
			<circle cx='83' cy='137' fill='#16a34a' r='5' />
			<g transform='translate(198 366)'>
				<rect fill='white' height='32' rx='6' width='114' />
				<path d='M21 11q-5 5 0 10m-4-13q-8 8 0 16m11-13q5 5 0 10m4-13q8 8 0 16' strokeWidth='1.7' />
				<circle cx='24.5' cy='16' fill='#15803d' r='2' />
				<text fill='#15803d' fontFamily='monospace' fontSize='14' letterSpacing='2' stroke='none' x='47' y='21'>
					RFID
				</text>
			</g>
			<path d='M255 366v-36l72-36v-44' strokeDasharray='4 4' />
			<circle cx='327' cy='250' fill='white' r='4' />
		</svg>
	)
}
