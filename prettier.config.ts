import type { Config } from 'prettier'

export default {
	useTabs: true,
	tabWidth: 3,
	trailingComma: 'none',
	endOfLine: 'auto',
	singleQuote: true,
	printWidth: 120,
	jsxSingleQuote: true,
	bracketSameLine: true,
	bracketSpacing: true,
	arrowParens: 'always',
	semi: false,
	plugins: [
		'prettier-plugin-tailwindcss',
		'prettier-plugin-tailwindcss-canonical-classes',
		'@ianvs/prettier-plugin-sort-imports',
		'prettier-plugin-organize-imports'
	],
	importOrder: ['<THIRD_PARTY_MODULES>', '', '<BUILTIN_MODULES>', '', '^[.]'],
	tailwindStylesheet: './src/styles/index.css',
	tailwindcssCanonicalStylesheet: './src/styles/index.css'
} satisfies Config
