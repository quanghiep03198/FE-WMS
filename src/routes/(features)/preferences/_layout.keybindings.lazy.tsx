import { createLazyFileRoute } from '@tanstack/react-router'
import { createColumnHelper } from '@tanstack/react-table'
import type { Table } from '@tanstack/react-table'
import { Search } from 'lucide-react'
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

import DataTable from '@components/addons/tanstack-table'
import { fuzzySort } from '@components/addons/tanstack-table/utils/fuzzy-sort.util'
import { DebouncedInput } from '@components/customs/debounced-input'
import { Div } from '@components/customs/div'
import { PageDescription, PageHeader, PageSeparator, PageTitle, PageWrapper } from '@components/shared/page'
import { Badge } from '@components/ui/badge'
import { navigationConfig } from '@configs/navigation.config'
import type { NavigationConfig } from '@configs/navigation.config'

type CommandList = Pick<NavigationConfig, 'title' | 'keybinding'>[]

export const Route = createLazyFileRoute('/(features)/preferences/_layout/keybindings')({
	component: KeybindingsPage
})

function KeybindingsPage() {
	const { t } = useTranslation()

	const navigationCommands = Object.values(navigationConfig)
		.flat()
		.filter((item) => !!item.keybinding)
		.map((item, index) => ({
			id: String(index + 1),
			title: t(item.title, { defaultValue: item.title }),
			keybinding: String(item.keybinding).split('.').join(' + ')
		}))
		.concat() as unknown as CommandList

	const extendedCommands = [
		{
			title: t('ns_common:actions.search', { defaultValue: null }),
			keybinding: 'ctrl + k'
		},
		{
			title: t('ns_common:actions.toggle_theme', { defaultValue: null }),
			keybinding: 'ctrl + alt + t'
		},
		{
			title: t('ns_common:actions.toggle_sidebar', { defaultValue: null }),
			keybinding: 'ctrl + b'
		},
		{
			title: t('ns_common:actions.logout', { defaultValue: null }),
			keybinding: 'ctrl + q'
		}
	].map((item, index) => ({
		...item,
		id: String(Object.values(navigationConfig).flat().length + index + 1)
	})) as CommandList

	const columnHelper = createColumnHelper<Pick<NavigationConfig, 'title' | 'keybinding'>>()

	const columns = [
		columnHelper.accessor('title', {
			header: t('ns_common:settings.function'),
			enableSorting: true,
			enableColumnFilter: true,
			enableResizing: false,
			filterFn: 'fuzzy',
			sortingFn: fuzzySort,
			minSize: 200
		}),
		columnHelper.accessor('keybinding', {
			header: t('ns_common:navigation.keyboard_shortcut'),
			enableSorting: true,
			enableColumnFilter: true,
			enableResizing: false,
			filterFn: 'fuzzy',
			sortingFn: fuzzySort,
			minSize: 300,
			cell: ({ getValue }) => (
				<Badge variant='secondary'>
					<kbd>{getValue()}</kbd>
				</Badge>
			)
		})
	]

	return (
		<Fragment>
			<title>{t('ns_common:navigation.keyboard_shortcut')}</title>
			<meta content={t('ns_preference:captions.keybindings')} name='description' />

			<PageWrapper className='space-y-6'>
				<PageHeader>
					<PageTitle>{t('ns_common:navigation.keyboard_shortcut')}</PageTitle>
					<PageDescription>{t('ns_preference:captions.keybindings')}</PageDescription>
				</PageHeader>
				<PageSeparator className='block!' />
				<DataTable
					enableColumnResizing
					border='bottom-only'
					columns={columns}
					containerProps={{ className: 'h-[50vh]' }}
					data={navigationCommands.concat(extendedCommands)}
					initialState={{
						pagination: {
							pageSize: 50,
							pageIndex: 0
						}
					}}
					toolbarProps={{
						override: true,
						render: ({ table }: { table: Table<Pick<NavigationConfig, 'title' | 'keybinding'>> }) => (
							<Div className='flex h-10 w-1/3 items-center gap-x-2 self-end overflow-hidden rounded-md border px-4 py-2'>
								<Search />
								<DebouncedInput
									className='p-0'
									placeholder={t('ns_common:actions.search') + '...'}
									value={table.getState().globalFilter}
									onChange={(value) => table.setGlobalFilter(value)}
								/>
							</Div>
						)
					}}
				/>
			</PageWrapper>
		</Fragment>
	)
}
