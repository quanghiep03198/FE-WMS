import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { buttonVariants } from '@components/ui/button'
import { navigationConfig } from '@configs/navigation.config'

const Navbar: React.FC = () => {
	const { t } = useTranslation('ns_common')

	return (
		<Div
			as='nav'
			className='bg-background/90 z-20 flex scrollbar-none gap-x-1 gap-y-2 overflow-auto py-6 xl:absolute xl:top-40 xl:w-80 xl:flex-col'>
			{navigationConfig.preferences.map((item, index) => (
				<Link
					activeProps={{ className: 'text-primary hover:text-primary bg-primary/10' }}
					key={index.toString()}
					to={item.url}
					className={cn(
						'flex text-base font-normal xl:w-full',
						buttonVariants({ variant: 'ghost', className: 'justify-start gap-x-3' })
					)}>
					<Typography>{t(item.title, { defaultValue: item.title })}</Typography>
				</Link>
			))}
		</Div>
	)
}

export default Navbar
