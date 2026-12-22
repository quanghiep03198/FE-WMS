import { act, render } from '@testing-library/react'
import React from 'react'
import { expect, it, vi } from 'vitest'

import SyncDataTrigger from '../../src/features/finished-goods/components/finished-goods-inbound/side-toolbar/sync-data-trigger'

const socket = vi.hoisted(() => ({ on: vi.fn(), off: vi.fn(), emit: vi.fn() }))

vi.mock('@stores/socket.store', () => ({
	useSocketContext: () => ({ io: socket, isConnected: true })
}))
vi.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }))
vi.mock('morphicons/react', () => ({ MorphIcon: () => null }))
vi.mock('@components/motions/split-text', () => ({ default: ({ text }: { text: string }) => <span>{text}</span> }))

it('draws a connector when a waiting synchronization step becomes active', () => {
	const { container } = render(<SyncDataTrigger />)
	const onMessage = socket.on.mock.calls.find(([event]) => event === 'sync_decker_data')?.[1]
	expect(onMessage).toBeTypeOf('function')

	const update = (status: 'waiting' | 'processing' | 'completed') => {
		act(() =>
			onMessage(
				JSON.stringify({
					metadata: [
						{ id: 1, name: 'first', status: 'completed' },
						{ id: 2, name: 'second', status }
					]
				})
			)
		)
	}

	update('waiting')
	expect(container.querySelector('svg[data-index="0"]')).not.toBeInTheDocument()
	expect(container.querySelector('svg[data-index="1"]')).not.toBeInTheDocument()

	update('processing')
	const connector = container.querySelector('svg[data-index="1"]')
	expect(connector).toBeInTheDocument()
	expect(connector).toHaveAttribute('aria-hidden', 'true')
	expect(connector?.querySelector('line')).toBeInTheDocument()

	update('completed')
	expect(container.querySelector('svg[data-index="1"]')).toBe(connector)
	expect(connector).toHaveAttribute('data-status', 'completed')
})
