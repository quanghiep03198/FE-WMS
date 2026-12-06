import { act, render } from '@testing-library/react'
import React from 'react'
import { afterEach, expect, it, vi } from 'vitest'

import SplitText from '../../src/components/motions/split-text'

const observers: TestIntersectionObserver[] = []

class TestIntersectionObserver implements IntersectionObserver {
	readonly root = null
	readonly rootMargin = '200px'
	readonly scrollMargin = '0px'
	readonly thresholds = [0]

	constructor(private callback: IntersectionObserverCallback) {
		observers.push(this)
	}

	observe() {}
	disconnect() {}
	unobserve() {}
	takeRecords(): IntersectionObserverEntry[] {
		return []
	}

	emit(target: Element, isIntersecting: boolean) {
		const rect = new DOMRect()
		this.callback(
			[
				{
					target,
					isIntersecting,
					boundingClientRect: rect,
					intersectionRect: rect,
					rootBounds: null,
					intersectionRatio: isIntersecting ? 1 : 0,
					time: 0
				}
			],
			this
		)
	}
}

afterEach(() => {
	observers.length = 0
	vi.restoreAllMocks()
	vi.unstubAllGlobals()
})

it('defers splitting view-triggered text until it approaches the viewport', () => {
	vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
	const { container } = render(<SplitText text='Deferred heading' />)
	const heading = container.querySelector('p')!

	expect(container.querySelector('.split-char')).not.toBeInTheDocument()
	expect(heading).toBeVisible()

	act(() => {
		observers[0].emit(heading, false)
	})
	expect(container.querySelector('.split-char')).not.toBeInTheDocument()

	act(() => {
		observers[0].emit(heading, true)
	})

	expect(container.querySelector('.split-char')).toBeInTheDocument()
})

it('initializes immediately for load-triggered text', () => {
	vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
	const { container } = render(<SplitText text='Immediate heading' trigger='load' />)

	expect(container.querySelector('.split-char')).toBeInTheDocument()
})

it('initializes view-triggered text when IntersectionObserver is unavailable', () => {
	vi.stubGlobal('IntersectionObserver', undefined)
	const { container } = render(<SplitText text='Fallback heading' />)

	expect(container.querySelector('.split-char')).toBeInTheDocument()
})

it('shows unsplit text immediately when reduced motion is requested', () => {
	vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
	vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
		matches: query === '(prefers-reduced-motion: reduce)',
		media: query,
		onchange: null,
		addListener: () => undefined,
		removeListener: () => undefined,
		addEventListener: () => undefined,
		removeEventListener: () => undefined,
		dispatchEvent: () => false
	}))
	const onComplete = vi.fn()
	const { container } = render(<SplitText onLetterAnimationComplete={onComplete} text='Reduced motion' />)

	expect(container.querySelector('p')).toBeVisible()
	expect(container.querySelector('.split-char')).not.toBeInTheDocument()
	expect(onComplete).toHaveBeenCalledOnce()
})
