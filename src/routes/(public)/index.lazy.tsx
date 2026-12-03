import { createLazyFileRoute } from '@tanstack/react-router'
import { Fragment } from 'react'

import env from '@common/utils/env'
import PageComposition from '../../features/landing/components/page-composition'
import { PageProvider } from '../../features/landing/contexts/page-context'

export const Route = createLazyFileRoute('/(public)/')({
	component: Page
})

function Page() {
	const url = env('VITE_APP_DOMAIN')

	return (
		<Fragment>
			<title>Warehouse Management System</title>
			<meta content='Greenland Warehouse Management System' name='description' />
			<script type='application/ld+json'>
				{JSON.stringify({
					'@context': 'https://schema.org',
					'@type': 'Organization',
					name: 'Greenland Warehouse Management System',
					url: url,
					logo: new URL('logo.svg', url)
				})}
			</script>
			<PageProvider>
				<PageComposition />
			</PageProvider>
		</Fragment>
	)
}
