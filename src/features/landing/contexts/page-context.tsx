import { useInViewport, useMemoizedFn } from 'ahooks'
import type { RefObject } from 'react'
import { createContext, use, useRef, useState } from 'react'

import CTASection from '../components/cta-section'
import CTA2Section from '../components/cta2-section'
import FAQsSection from '../components/faq-section'
import FeaturesSection from '../components/features-section'
import LogoCloud from '../components/logo-cloud'
import SupportSection from '../components/support-section'

type TNavigationLink = {
	title: string
	href: string
	SectionComponent: React.FunctionComponent
}

type TPageContext = {
	activeMenu: string
	handleMenuClick: (index: number) => void
	menuRef: RefObject<Nullish<HTMLDivElement>[]>
	parentScrollRef: RefObject<Nullish<HTMLDivElement>>
	contentScrollRef: RefObject<Nullish<HTMLDivElement>>
}

export const navigationConfig: TNavigationLink[] = [
	{
		title: 'Intro',
		href: 'cta',
		SectionComponent: CTASection
	},
	{
		title: 'Features',
		href: 'outstanding-features',
		SectionComponent: FeaturesSection
	},
	{
		title: 'Deployment',
		href: 'high-availability',
		SectionComponent: CTA2Section
	},
	{
		title: 'FAQs',
		href: 'faqs',
		SectionComponent: FAQsSection
	},
	{
		title: 'Support',
		href: 'support',
		SectionComponent: SupportSection
	},
	{
		title: 'Technologies',
		href: 'technologies',
		SectionComponent: LogoCloud
	}
]

const PageContext = createContext<TPageContext>({
	activeMenu: '',
	handleMenuClick: () => {},
	menuRef: { current: [] },
	parentScrollRef: { current: null },
	contentScrollRef: { current: null }
})

export const PageProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
	const [activeMenu, setActiveMenu] = useState(navigationConfig[0]?.href)
	const menuRef = useRef<HTMLDivElement[]>([])
	const contentScrollRef = useRef<HTMLDivElement>(null)
	const parentScrollRef = useRef<HTMLDivElement>(null)

	const callback = useMemoizedFn((entry) => {
		if (entry.isIntersecting) {
			const active = entry.target.getAttribute('id') ?? ''
			setActiveMenu(active)
		}
	})

	const handleMenuClick = useMemoizedFn((index) => {
		const contentEl = contentScrollRef.current
		contentEl?.scrollTo({
			top: menuRef.current[index]?.offsetTop - (window.outerHeight - menuRef.current[index]?.offsetHeight) / 2,
			behavior: 'smooth'
		})
	})

	useInViewport(menuRef.current, {
		callback,
		root: () => parentScrollRef.current,
		rootMargin: '-50% 0px -50% 0px'
	})

	return (
		<PageContext.Provider
			value={{
				handleMenuClick,
				activeMenu,
				menuRef,
				parentScrollRef,
				contentScrollRef
			}}>
			{children}
		</PageContext.Provider>
	)
}

export const usePageContext = () => use(PageContext)
