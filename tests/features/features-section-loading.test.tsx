import { render, screen } from '@testing-library/react'
import React from 'react'
import { expect, it, vi } from 'vitest'

vi.mock('ahooks', () => ({ useInViewport: () => [false] }))
vi.mock('@hooks/use-media-query', () => ({ default: () => false }))
vi.mock('@features/landing/contexts/page-context', () => ({
	usePageContext: () => ({ contentScrollRef: { current: null } })
}))
vi.mock('@components/motions/split-text', () => ({
	default: ({ text }: { text: string }) => <h1>{text}</h1>
}))
vi.mock('@features/landing/components/animated-chip', () => ({ default: () => null }))
vi.mock('@features/landing/components/features-bento', () => ({
	default: () => <div>Feature illustrations loaded</div>
}))

import FeaturesSection from '@features/landing/components/features-section'

it('reserves the illustration grid while its separate chunk loads', async () => {
	const { container } = render(<FeaturesSection />)

	expect(container.querySelector('[data-slot="features-bento-placeholder"]')).toBeInTheDocument()
	expect(await screen.findByText('Feature illustrations loaded')).toBeInTheDocument()
	expect(container.querySelector('[data-slot="features-bento-placeholder"]')).not.toBeInTheDocument()
})
