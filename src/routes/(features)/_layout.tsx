import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { Fragment } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import tw from 'tailwind-styled-components'

import Loading from '@components/shared/loading'
import NetworkDetector from '@components/shared/network-detector'
import { SidebarProvider } from '@components/ui/sidebar'
import { ErrorBoundaryFallback } from '../../components/errors/error-boundary-fallback'
import UnsupportedScreen from '../../components/errors/unsupported-screen'
import AuthGuard from '../../components/guards/auth-guard'
import NavSidebar from '../../components/partials/app-layout/nav-sidebar'
import Navbar from '../../components/partials/app-layout/navbar'
import { BreadcrumbProvider } from '../../contexts/breadcrumb-context'

export const Route = createFileRoute('/(features)/_layout')({
	component: Layout,
	pendingComponent: Loading,
	beforeLoad: ({ context: { isAuthenticated } }) => {
		if (!isAuthenticated) throw redirect({ to: '/login' })
	}
})

function Layout() {
	return (
		<Fragment>
			<UnsupportedScreen />
			<AuthGuard>
				<SidebarProvider
					className='h-screen'
					data-state-persistent-key='appSidebarOpen'
					suppressHydrationWarning={true}>
					<NavSidebar />
					<LayoutWrapper>
						<BreadcrumbProvider>
							<Navbar />
							<OutletWrapper id='outlet-wrapper'>
								<ErrorBoundary
									fallbackRender={({ error, resetErrorBoundary }) => {
										return (
											<ErrorBoundaryFallback
												error={error as Error}
												resetError={(args) => {
													resetErrorBoundary(args)
												}}
											/>
										)
									}}>
									<Outlet />
								</ErrorBoundary>
							</OutletWrapper>
						</BreadcrumbProvider>
					</LayoutWrapper>
				</SidebarProvider>
			</AuthGuard>
			<NetworkDetector />
		</Fragment>
	)
}

const LayoutWrapper: React.FC<React.ComponentProps<'div'>> = tw.div`
	relative h-full flex-1 overflow-y-auto scrollbar-none @container/layout-wrapper bg-(--background-alt)
	[counter-reset:h_var(--screen-height)_w_var(--screen-width)]
	[--background-alt:hsl(0_0%_97.1%)]
	dark:[--background-alt:hsl(0_0%_6.1%)]
	[--scrollbar-thickness:10px] 
	[--outlet-padding:12px] 
	[--header-height:56px] 
	[--outlet-wrapper-height:calc(var(--screen-height,100dvh)*1px-var(--header-height)-var(--outlet-padding))]
	xl:max-xxl:[--outlet-wrapper-height:calc(var(--screen-height,100dvh)*1px-var(--header-height)-2*var(--outlet-padding))]
	xxl:[--header-height:80px]
`

const OutletWrapper: React.FC<React.ComponentProps<'main'>> = tw.main`
	[view-transition-name:main-content] contain-content relative flex-1 basis-full py-(--outlet-padding) xxl:px-6 xxl:pt-0 xl:px-4 lg:px-4 md:px-2 sm:px-2
`
