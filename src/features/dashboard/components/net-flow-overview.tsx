import { defineChart, lineY } from '@tanstack/charts'
import { d3Curve } from '@tanstack/charts/d3/shape'
import { scaleBand } from '@tanstack/charts/scales/band'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { tooltip } from '@tanstack/charts/tooltip'
import { curveMonotoneX } from 'd3-shape'
import { format } from 'date-fns'
import { capitalize } from 'lodash-es'
import { ChartSpline } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import formatIntlNumber from '@common/utils/format-intl-number'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@components/ui/card'
import { ChartContainer, chartMarkRenderer, ChartPlot } from '@components/ui/chart'
import { Skeleton } from '@components/ui/skeleton'
import { useAnimatedChartValues } from '@hooks/addons/tanstack-chart/use-animated-chart-values'
import { useDrawProgress } from '@hooks/addons/tanstack-chart/use-draw-progress'
import { useDateLocale } from '@hooks/use-date-locale'
import { getTrendingIcon, getTrendingPercentageChange } from '../helpers'
import { useGetLastSixMonthsNetFlow } from '../hooks/use-statistic-request'

type NetFlowChartDatum = {
	month: string
	net_flow: number
}

const valueAccessors = {
	key: (row: NetFlowChartDatum) => row.month,
	value: (row: NetFlowChartDatum) => row.net_flow,
	withValue: (row: NetFlowChartDatum, value: number): NetFlowChartDatum => ({ ...row, net_flow: value })
}

const NetFlowOverview: React.FC = () => {
	const { t, i18n } = useTranslation()
	const { data, isLoading } = useGetLastSixMonthsNetFlow()
	const dateLocale = useDateLocale()

	const chartData = useMemo<NetFlowChartDatum[]>(
		() =>
			(data ?? []).map((period) => ({
				month: capitalize(
					format(new Date(new Date().getFullYear(), period.month - 1), 'MMM', { locale: dateLocale })
				),
				net_flow: period.net_flow
			})),
		[data, dateLocale]
	)
	const chartConfig = useMemo(
		() => ({ net_flow: { label: t('ns_dashboard:statistic.net_flow'), color: 'var(--chart-1)' } }),
		[i18n.language]
	)

	// Giá trị đang được nội suy: đường line chạy mượt từ giá trị cũ sang giá trị mới
	const { values: animatedData } = useAnimatedChartValues(data ? chartData : undefined, valueAccessors)

	// Lần đầu: đường line hiện đúng hình dạng cuối và được clip dần từ trái sang phải.
	// Hook nội suy vẫn chạy ngầm (500ms) nên khi vẽ xong (900ms) animatedData đã khớp chartData, chuyển qua không bị giật.
	// Từ đó về sau, mọi thay đổi dữ liệu đều morph mượt qua animatedData.
	const hasData = Array.isArray(data) && data.length > 0
	const drawProgress = useDrawProgress(!isLoading && hasData)
	const isDrawing = drawProgress < 1
	const lineData = isDrawing ? chartData : animatedData

	// Domain trục Y tính từ dữ liệu thật (không phải dữ liệu đang animate) nên trục đứng yên suốt animation
	const yScale = useMemo(() => {
		const values = chartData.map((row) => row.net_flow)
		const min = Math.min(0, ...values)
		const max = Math.max(0, ...values)

		return scaleLinear()
			.domain(min === max ? [0, 1] : [min, max])
			.nice(4)
	}, [chartData])

	// Domain trục X cố định theo dữ liệu thật: animatedData ban đầu là mảng rỗng nên nếu để thư viện suy ra
	// thì nhãn tháng chỉ xuất hiện sau frame đầu tiên
	const xScale = useMemo(
		() =>
			scaleBand<string>()
				.domain(chartData.map((row) => row.month))
				.paddingInner(0.2)
				.paddingOuter(0.1),
		[chartData]
	)

	// Tooltip luôn hiện giá trị thật, không hiện giá trị trung gian của animation
	const actualValues = useMemo(() => new Map(chartData.map((row) => [row.month, row.net_flow])), [chartData])

	const chartDefinition = useMemo(
		() =>
			defineChart({
				marks: [
					lineY(lineData, {
						id: 'net-flow-line',
						renderer: chartMarkRenderer,
						key: (row) => row.month,
						x: 'month',
						y: 'net_flow',
						stroke: 'var(--color-net_flow)',
						strokeWidth: 2,
						curve: d3Curve(curveMonotoneX),
						lineCap: 'round',
						lineJoin: 'round',
						points: true
					})
				],
				scales: {
					x: {
						scale: xScale,
						axis: {
							line: false
						}
					},
					y: { scale: yScale, grid: true }
				},
				focus: 'nearest-y',
				// Marks là canvas và đã được nội suy ở trên, nên tắt animation SVG để trục không chuyển động
				svgAnimation: false,
				tooltip: {
					use: tooltip,
					content: (points) => ({
						title: String(points[0]?.xValue ?? ''),
						rows: points.map((point) => ({
							label: chartConfig.net_flow.label,
							value: formatIntlNumber(actualValues.get(point.datum.month) ?? Number(point.yValue ?? 0)),
							color: 'var(--color-net_flow)'
						}))
					})
				}
			}),
		[lineData, actualValues, chartConfig, xScale, yScale]
	)

	const percentageChange = useMemo(() => {
		if (!Array.isArray(data) || data.length === 0) return 0

		const percent =
			((data[data.length - 1].net_flow - data[data.length - 2].net_flow) /
				Math.abs(data[data.length - 2].net_flow)) *
			100
		return Number.parseFloat(percent.toFixed(2))
	}, [data])

	const isEmpty = !Array.isArray(data) || data.length === 0

	return (
		<Card className='h-full' data-role='card'>
			<CardHeader>
				<CardTitle>{t('ns_dashboard:statistic.net_flow')}</CardTitle>
				<CardDescription>{t('ns_dashboard:net_flow_description')}</CardDescription>
			</CardHeader>
			<CardContent className='flex-1'>
				{isLoading ? (
					<Skeleton className='w-full place-content-center place-items-center @xs:h-72 @xl:h-80' />
				) : isEmpty ? (
					<Div className='bg-muted text-muted-foreground flex h-full min-h-80 w-full flex-1 items-center justify-center gap-x-2 rounded-lg text-base'>
						<ChartSpline size={32} strokeWidth={1} />
						{t('ns_common:table.no_data')}
					</Div>
				) : (
					<ChartContainer
						config={chartConfig}
						style={{ '--clip-right': `${(1 - drawProgress) * 100}%` } as React.CSSProperties}
						className={cn(
							isEmpty ? 'h-full max-w-full' : 'w-full @xs:h-72 @xl:h-80 @3xl:max-h-full @3xl:min-h-80',
							// Chỉ clip lớp canvas (đường line); trục là SVG nên đứng yên
							isDrawing && '[&_canvas]:[clip-path:inset(0_var(--clip-right)_0_0)]'
						)}>
						<ChartPlot
							valueAnimation
							ariaLabel={t('ns_dashboard:statistic.net_flow')}
							definition={chartDefinition}
						/>
					</ChartContainer>
				)}
			</CardContent>
			{isLoading ? (
				<CardFooter>
					<Div className='space-y-1'>
						<Skeleton className='h-4 w-40' />
						<Skeleton className='h-4 w-20' />
					</Div>
				</CardFooter>
			) : (
				!isEmpty && (
					<CardFooter>
						<Div className='space-y-1 *:text-sm'>
							<Typography className='flex items-center gap-2 leading-loose font-medium'>
								{t(...getTrendingPercentageChange(percentageChange))}
								{(() => {
									const TrendIcon = getTrendingIcon(percentageChange)
									return <TrendIcon />
								})()}
							</Typography>
							<Typography
								className='text-muted-foreground flex items-center gap-2 leading-none capitalize'
								color='muted'>
								{format(new Date(new Date().getFullYear(), data[0].month - 1, 1), 'PPP', {
									locale: dateLocale
								})}
								{' - '}
								{format(new Date(), 'PPP', {
									locale: dateLocale
								})}
							</Typography>
						</Div>
					</CardFooter>
				)
			)}
		</Card>
	)
}

export default NetFlowOverview
