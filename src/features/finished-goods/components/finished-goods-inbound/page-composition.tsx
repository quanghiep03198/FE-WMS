import tw from 'tailwind-styled-components'

const Container: React.FC<React.ComponentProps<'div'>> = tw.div`
	[--toolbar-height:48px]
	@container/page-container group flex-1 items-stretch overflow-y-auto
`

const Wrapper: React.FC<React.ComponentProps<'div'>> =
	tw.div`w-full h-full items-stretch grid grid-cols-1 @[920px]/page-container:grid-cols-2 @[1366px]/page-container:grid-cols-3 gap-4`

export default { Container, Wrapper }
