import { act, render } from '@testing-library/react'
import React from 'react'
import { afterEach, expect, it, vi } from 'vitest'

import FeaturesBento from '@features/landing/components/features-bento'

const observers: TestResizeObserver[] = []
const intersections: TestIntersectionObserver[] = []

class TestResizeObserver implements ResizeObserver {
	target: Element | null = null

	constructor(private callback: ResizeObserverCallback) {
		observers.push(this)
	}

	observe(target: Element) {
		this.target = target
	}

	unobserve() {}
	disconnect() {}

	emit(width: number, height: number) {
		if (!this.target) throw new Error('No observed element')
		const contentRect = new DOMRectReadOnly(0, 0, width, height)
		this.callback(
			[{ target: this.target, contentRect, borderBoxSize: [], contentBoxSize: [], devicePixelContentBoxSize: [] }],
			this
		)
	}
}

class TestIntersectionObserver implements IntersectionObserver {
	readonly root = null
	readonly rootMargin = '0px'
	readonly scrollMargin = '0px'
	readonly thresholds = [0]
	target: Element | null = null

	constructor(private callback: IntersectionObserverCallback) {
		intersections.push(this)
	}

	observe(target: Element) {
		this.target = target
	}
	unobserve() {}
	disconnect() {}
	takeRecords(): IntersectionObserverEntry[] {
		return []
	}
	emit() {
		if (!this.target) throw new Error('No observed element')
		const rect = new DOMRectReadOnly()
		this.callback(
			[
				{
					target: this.target,
					isIntersecting: true,
					boundingClientRect: rect,
					intersectionRect: rect,
					rootBounds: null,
					intersectionRatio: 1,
					time: 0
				}
			],
			this
		)
	}
}

afterEach(() => {
	observers.length = 0
	intersections.length = 0
	vi.restoreAllMocks()
	vi.unstubAllGlobals()
})

it('keeps card text available while deferring illustrations until the grid approaches the viewport', () => {
	vi.stubGlobal('ResizeObserver', TestResizeObserver)
	vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
	const { container, getByText } = render(
		<FeaturesBento disableAnimations items={[{ title: 'Analytics', visual: 'analytics' }]} />
	)

	expect(getByText('Analytics')).toBeVisible()
	expect(container.querySelector('.magic-bento__chart')).not.toBeInTheDocument()

	act(() => {
		intersections.forEach((observer) => observer.emit())
	})
	expect(container.querySelector('.magic-bento__chart')).toBeInTheDocument()
})

it('keeps caller-provided visuals mounted without waiting for intersection', () => {
	vi.stubGlobal('ResizeObserver', TestResizeObserver)
	vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
	const { getByText } = render(<FeaturesBento disableAnimations items={[{ visual: <span>Custom visual</span> }]} />)

	expect(getByText('Custom visual')).toBeInTheDocument()
})

it('draws the analytics chart from observed dimensions without synchronous layout reads', () => {
	vi.stubGlobal('ResizeObserver', TestResizeObserver)
	vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
	const readWidth = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get')
	const readHeight = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get')
	const { container } = render(<FeaturesBento disableAnimations items={[{ visual: 'analytics' }]} />)
	act(() => {
		intersections.forEach((observer) => observer.emit())
	})
	const plot = container.querySelector('.magic-bento__chart > div:nth-child(2)')
	const plotObserver = observers.find((observer) => observer.target === plot)
	expect(plotObserver).toBeDefined()
	expect(readWidth).not.toHaveBeenCalled()
	expect(readHeight).not.toHaveBeenCalled()

	act(() => {
		plotObserver?.emit(240, 100)
	})
	expect(plot?.querySelector('svg')).toHaveAttribute('viewBox', '0 0 240 100')

	act(() => {
		plotObserver?.emit(180, 90)
	})
	expect(plot?.querySelector('svg')).toHaveAttribute('viewBox', '0 0 180 90')
	expect(readWidth).not.toHaveBeenCalled()
	expect(readHeight).not.toHaveBeenCalled()
})
