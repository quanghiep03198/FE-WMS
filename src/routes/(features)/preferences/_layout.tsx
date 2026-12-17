import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { useKeyPress } from 'ahooks'

import AuthGuard from '@components/guards/auth-guard'
import Loading from '@components/shared/loading'
import useAuth from '@hooks/use-auth'
import LayoutComposition from '../../../components/partials/preference-layout/layout-composition'

export const Route = createFileRoute('/(features)/preferences/_layout')({
	component: Layout,
	pendingComponent: Loading,
	beforeLoad: ({ context: { isAuthenticated } }) => {
		if (!isAuthenticated)
			throw redirect({
				to: '/login'
			})
	}
})

function Layout() {
	const { logout } = useAuth()

	useKeyPress('ctrl.q', (e) => {
		e.preventDefault()
		logout()
	})

	return (
		<AuthGuard>
			<LayoutComposition.Container>
				<LayoutComposition.Heading />
				<LayoutComposition.MainSection>
					<LayoutComposition.Navbar />
					<LayoutComposition.OutletWrapper>
						<Outlet />
					</LayoutComposition.OutletWrapper>
				</LayoutComposition.MainSection>
			</LayoutComposition.Container>
		</AuthGuard>
	)
}
