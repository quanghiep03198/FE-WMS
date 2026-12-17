import { TanStackDevtools } from '@tanstack/react-devtools'
import type { QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { LucideProvider } from 'lucide-react'
import { Fragment } from 'react'

import { Toaster } from '@components/ui/sonner'
import { AppConfigs } from '@configs/app.config'

export type RootRouteContext = {
	queryClient: QueryClient
	isAuthenticated: boolean
}

export const Route = createRootRouteWithContext<RootRouteContext>()({
	component: () => (
		<Fragment>
			<LucideProvider size={16}>
				<Outlet />
				<Toaster
					className='pointer-events-auto'
					duration={AppConfigs.TOAST_DURATION}
					expand={true}
					pauseWhenPageIsHidden={true}
					position='bottom-right'
					visibleToasts={3}
				/>
			</LucideProvider>
			<TanStackDevtools
				config={{
					position: 'bottom-right'
				}}
				plugins={[
					{
						name: 'Tanstack Router',
						render: <TanStackRouterDevtoolsPanel />
					},
					{
						name: 'Tanstack Query',
						render: <ReactQueryDevtoolsPanel />
					}
				]}
			/>
		</Fragment>
	)
})
