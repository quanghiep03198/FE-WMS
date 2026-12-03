import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'

import { Div } from '@components/customs/div'
import { Typography } from '@components/customs/typography'
import { Sheet, SheetContent, SheetTrigger } from '@components/ui/sheet'
import DataRestoration from './data-restoration'
import FullscreenToggleBox from './fullscreen-toggle-box'
import StockTransactionHistory from './stock-transaction-history'
import SyncDataTrigger from './sync-data-trigger'

const SideToolbar: React.FC = () => {
	const { t } = useTranslation()

	return (
		<>
			<Sheet>
				<SheetTrigger className='hidden' id='side-toolbar-sheet-trigger' />
				<SheetContent
					className='scroll-fade-y max-w-lg overflow-y-scroll!'
					side='left'
					onOpenAutoFocus={(e) => e.preventDefault()}>
					<Div className='max-h-full flex-1 space-y-6'>
						<Div className='space-y-3'>
							<Typography className='text-lg font-semibold sm:text-base md:text-base'>
								{t('ns_common:titles.general_settings')}
							</Typography>
							{/* <EpcDeduplicationToggleBox /> */}
							<FullscreenToggleBox />
						</Div>
						<StockTransactionHistory />
						<DataRestoration />
						<SyncDataTrigger />
					</Div>
				</SheetContent>
			</Sheet>
			<Aside>
				<ScrollArea>
					<Div className='w-full space-y-3 @4xl:col-span-5 @4xl:col-start-1 @4xl:row-span-1'>
						<Typography className='text-lg font-semibold sm:text-base md:text-base'>
							{t('ns_common:titles.general_settings')}
						</Typography>
						{/* <EpcDeduplicationToggleBox /> */}
						<FullscreenToggleBox />
					</Div>
					<StockTransactionHistory />
					<DataRestoration />
					<SyncDataTrigger />
				</ScrollArea>
			</Aside>
		</>
	)
}

const Aside = tw.div`@[1024px]/page-container:block hidden bg-sidebar overflow-hidden h-full rounded-lg border`

const ScrollArea = tw.div`
	@container flex flex-col grow basis-full sticky group h-full
	max-h-(--outlet-wrapper-height) scrollbar-none overflow-y-auto scroll-fade-y
	sm:rounded-none sm:border-none items-stretch gap-x-4 gap-y-6 p-4
	group-has-[#toggle-fullscreen[data-state=checked]]:relative group-has-[#toggle-fullscreen[data-state=checked]]:top-auto 
	
`

export default SideToolbar
