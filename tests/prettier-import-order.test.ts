import { format } from 'prettier'
import { describe, expect, it } from 'vitest'

import prettierConfig from '../prettier.config'

describe('Prettier import order', () => {
	it('places external imports before project aliases and relative imports', async () => {
		const input = [
			"import relative from './relative'",
			"import feature from '@features/orders/components/order'",
			"import react from 'react'",
			"import common from '@common/utils/cn'",
			"import scoped from '@tanstack/react-query'",
			"import path from 'node:path'"
		].join('\n')

		const result = await format(input, { ...prettierConfig, filepath: 'src/example.ts' })

		expect(result).toBe(
			[
				"import scoped from '@tanstack/react-query'",
				"import react from 'react'",
				"import path from 'node:path'",
				'',
				"import common from '@common/utils/cn'",
				"import feature from '@features/orders/components/order'",
				"import relative from './relative'",
				''
			].join('\n')
		)
	})
})
