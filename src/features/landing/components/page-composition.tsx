import tw from 'tailwind-styled-components'

import { Div } from '@components/customs/div'
import { navigationConfig, usePageContext } from '../contexts/page-context'
import { ExploreRfidAgentBanner } from './explore-rfid-agent-banner'
import Footer from './footer'
import Header from './header'
import LogoCloud from './logo-cloud'

const PageComposition: React.FC = () => {
	const pageContext = usePageContext()

	return (
		<Container
			data-state='expanded'
			ref={pageContext?.parentScrollRef as React.RefObject<HTMLDivElement>}
			style={
				{
					'--primary-alt': 'var(--success)'
				} as React.CSSProperties
			}>
			<Main ref={pageContext?.contentScrollRef as React.RefObject<HTMLDivElement>}>
				<ExploreRfidAgentBanner />
				<Header />
				<Div>
					{navigationConfig.map(({ href, SectionComponent }, index) => (
						<Wrapper
							id={href}
							key={href}
							ref={(el: HTMLDivElement) => {
								if (pageContext?.menuRef?.current) pageContext.menuRef.current[index] = el
							}}>
							<SectionComponent />
						</Wrapper>
					))}
				</Div>
				<LogoCloud />
				<Footer />
			</Main>
		</Container>
	)
}

const Container: React.FC<React.ComponentProps<'div'>> =
	tw.div`relative h-screen z-10 overflow-hidden scroll-m-2 text-foreground antialiased group`
const Main: React.FC<React.ComponentProps<'div'>> =
	tw.div`overflow-y-auto h-full scrollbar-none overflow-x-hidden flex flex-col items-stretch`
const Wrapper: React.FC<React.ComponentProps<'div'>> =
	tw.div`relative z-0 xl:min-h-[80vh] xl:first:min-h-fit place-content-center`

export default PageComposition
