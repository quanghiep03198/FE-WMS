import { createFileRoute, Link, Navigate, redirect } from '@tanstack/react-router'
import { Fragment, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Theme, UserRole } from '@common/constants/enums'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import ShapeGrid from '@components/motions/shape-grid'
import AppLogo from '@components/shared/app-logo'
import GridBackground from '@components/shared/grid-background'
import { LanguageSelect } from '@components/shared/language-selector'
import Loading from '@components/shared/loading'
import { ThemeSwitcher } from '@components/shared/theme-switcher'
import { Badge } from '@components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@components/ui/card'
import LoginForm from '@features/auth/components/login/login-form'
import type { MascotAction, MascotActionType, MascotFocusTarget } from '@features/auth/components/login/login-mascot'
import LoginMascot from '@features/auth/components/login/login-mascot'
import useAuth from '@hooks/use-auth'
import useTheme from '@hooks/use-theme'
import type { FileRouteTypes } from '../../route-tree.gen'

export const Route = createFileRoute('/(auth)/login')({
	component: LoginPage,
	pendingComponent: Loading,
	beforeLoad: ({ context: { isAuthenticated } }) => {
		if (isAuthenticated)
			throw redirect({
				to: '/dashboard'
			})
	}
})

function LoginPage() {
	const { isAuthenticated, user } = useAuth()
	const { t } = useTranslation()
	const [mascotFocusTarget, setMascotFocusTarget] = useState<MascotFocusTarget>('none')
	const [passwordVisible, setPasswordVisible] = useState(false)
	const [usernameProgress, setUsernameProgress] = useState(0)
	const [mascotAction, setMascotAction] = useState<MascotAction | null>(null)
	const nextMascotActionId = useRef(0)
	const { theme } = useTheme()

	const isDark =
		theme === Theme.SYSTEM ? window.matchMedia('(prefers-color-scheme: dark)').matches : theme === Theme.DARK

	const handleMascotAction = (type: MascotActionType) => {
		setMascotAction({ type, id: ++nextMascotActionId.current })
	}

	if (isAuthenticated) {
		const redirectRoute: FileRouteTypes['to'] =
			Array.isArray(user?.roles) &&
			user.roles.every((role) => role === UserRole.IE_STAFF || role === UserRole.SECURITY_GUARD)
				? '/truckload-delivery'
				: '/dashboard'

		return <Navigate to={redirectRoute} />
	}

	return (
		<Fragment>
			<title>Login</title>
			<meta content='Warehouse management system authentication' name='description' />

			<Div className='z-10 relative flex justify-center items-center min-h-screen overflow-y-auto text-foreground scrollbar-none scrollbar'>
				<Div className='mx-auto relative z-20 grid gap-0 w-full max-w-6xl auto-rows-max gap-y-0 border-none bg-transparent! rounded-lg p-0 shadow-none xl:grid-cols-[1.5fr_1fr]'>
					<Div
						className='relative bg-background row-span-3 h-full hidden overflow-clip xl:flex xl:flex-col xl:justify-between xl:items-start'
						onContextMenu={(e) => e.preventDefault()}>
						<Div className='z-20 flex justify-between items-start w-full'>
							<Link className='group sm:zoom-[0.8]' data-state='expanded' to='/'>
								<AppLogo />
							</Link>
						</Div>
						<Div className='flex flex-col item-start gap-3 mt-auto relative z-20'>
							<Div className='prose bg-accent/50 text-accent-foreground p-4 rounded-md max-w-md text-pretty'>
								<Div className='flex items-center gap-2'>
									<Badge>{t('ns_auth:texts.full_digitization')}</Badge>
									<Badge>{t('ns_auth:texts.end_to_end_workflows')}</Badge>
								</Div>
								<Typography variant='blockquote'>{t('ns_auth:texts.supply_chain_description')}</Typography>
							</Div>
						</Div>
						<Div className='absolute inset-0 z-10'>
							<ShapeGrid
								cellSize={96}
								clickCascade={false}
								fade={0.75}
								fillOpacity={0.25}
								hoverFillColor={isDark ? '#fafafa' : '#171717'}
								intro={false}
								lineColor={isDark ? '#262626' : '#e5e5e5'}
								radius={0.1}
								speed={0.25}
								tiltX={45}
								tiltY={-30}
								trail={0.25}
								twinkle={0.25}
							/>
						</Div>
					</Div>
					<Card className='sm:border-none sm:shadow-none md:border-none md:shadow-none max-w-lg w-full mx-auto'>
						<CardHeader>
							<LoginMascot
								action={mascotAction}
								focusTarget={mascotFocusTarget}
								passwordVisible={passwordVisible}
								usernameProgress={usernameProgress}
							/>
							<CardTitle className=' mt-6 text-center text-2xl whitespace-nowrap'>
								{t('ns_auth:texts.title')}
							</CardTitle>
						</CardHeader>
						<CardContent>
							<LoginForm
								onMascotAction={handleMascotAction}
								onMascotFocusChange={setMascotFocusTarget}
								onMascotPasswordVisibilityChange={setPasswordVisible}
								onUsernameProgressChange={setUsernameProgress}
							/>
						</CardContent>
						<CardFooter className='flex justify-center items-center gap-4 pt-6'>
							<Div className='col-span-2 place-content-center place-items-start'>
								<LanguageSelect />
							</Div>
							<Div className='col-span-3 place-content-center place-items-end'>
								<ThemeSwitcher />
							</Div>
						</CardFooter>
					</Card>
				</Div>
			</Div>
			<GridBackground className='mask-[radial-gradient(75%_100%_at_top_left,white,transparent)]' />
		</Fragment>
	)
}
