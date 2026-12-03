import { createFileRoute, Navigate, useRouter } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { LoaderCircle } from 'lucide-react'
import { object, string } from 'zod'
import type { infer as Infer } from 'zod'

import { Div } from '@components/customs/div'
import { AuthService } from '@features/auth/services/auth.service'
import { UserService } from '@features/user/services/user.service'

const authorizationSearchSchema = object({
	token: string(),
	factory_code: string()
})

type AuthorizationSearchParams = Infer<typeof authorizationSearchSchema>

export const Route = createFileRoute('/(auth)/authorization')({
	validateSearch: (search: Record<string, unknown>): AuthorizationSearchParams =>
		authorizationSearchSchema.parse(search),
	component: Authorization,
	errorComponent: AuthorizationError,
	loaderDeps: ({ search }) => ({ search }),
	pendingComponent: Loading,
	loader: async ({ abortController }) => {
		// AuthService.setAccessToken(deps.search.token) // Persist access token
		await UserService.profile({ signal: abortController.signal })
		// useAuthStore.getState().setCurrentFactory(deps.search.factory_code as FactoryCode)
	}
})

function Authorization() {
	return <Navigate to='/dashboard' />
}

function AuthorizationError({ reset }: ErrorComponentProps) {
	const router = useRouter()
	router.invalidate().finally(() => {
		reset()
		AuthService.logout()
		router.navigate({ to: '/login' })
	})

	return null
}

function Loading() {
	return (
		<Div className='flex h-screen items-center justify-center gap-x-2'>
			<LoaderCircle className='animate-spin' /> Authorizing ...
		</Div>
	)
}
