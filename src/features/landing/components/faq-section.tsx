import { useInViewport } from 'ahooks'
import { format } from 'date-fns'
import { AtSign, Camera, CheckCheck, ChevronDown, Ellipsis, Mic, Paperclip, Plus, Send, SmilePlus } from 'lucide-react'
import { Fragment, useLayoutEffect, useRef } from 'react'

import generateAvatar from '@common/utils/generate-avatar'
import ChatBubble from '@components/customs/chat-bubble'
import { Div } from '@components/customs/div'
import { Typography, typographyVariants } from '@components/customs/typography'
import SplitText from '@components/motions/split-text'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@components/ui/accordion'
import { Avatar, AvatarImage } from '@components/ui/avatar'
import { Separator } from '@components/ui/separator'
import { usePageContext } from '../contexts/page-context'

const faqs = [
	{
		question: 'How can I get account to access to the application ?',
		answer:
			'Use your company email and password to log in. If you encounter any issues, please contact the IT department for assistance.'
	},
	{
		question: ' What should I do if I forget my password?',
		answer:
			'Click on the "Forgot Password" link on the login page. Enter your email address, and you will receive instructions on how to reset your password.'
	},
	{
		question: 'Can I access to the application out of office area ?',
		answer: "No, this is an internal application, you are only able to access application with company's network"
	},
	{
		question: 'Who do I contact for technical support?',
		answer:
			'If you encounter any technical issues, please contact the IT support team via the "Help" section. You can submit a ticket or use the live chat feature for immediate assistance.'
	},
	{
		question: 'How do I report a bug or suggest a feature?',
		answer:
			'Go to the "Feedback" section and select either "Report a Bug" or "Suggest a Feature." Fill out the form with detailed information and submit it.'
	}
]

const FAQsSection: React.FunctionComponent = () => {
	const containerRef = useRef<HTMLDivElement>(null)
	const chatBoxRef = useRef<HTMLDivElement>(null)
	const pageContext = usePageContext()
	const [containerInViewPort] = useInViewport(containerRef, {
		root: () => pageContext?.contentScrollRef?.current,
		threshold: 0.5
	})
	const [chatInViewPort] = useInViewport(chatBoxRef, {
		root: () => pageContext?.contentScrollRef?.current,
		threshold: 0.25
	})

	useLayoutEffect(() => {
		if (!chatBoxRef.current) return
		chatBoxRef.current.scrollTo({ top: 0 })
	}, [])

	return (
		<Div className='border-b w-full xl:min-h-[75vh] place-content-center place-items-center'>
			<Div
				className='animate-in fade-in-0 slide-in-from-bottom-4 xxl:max-w-8xl mx-auto flex w-full max-w-7xl grow flex-col-reverse items-center gap-14 px-3 py-10 duration-700 lg:flex-row-reverse xl:flex-row-reverse xl:gap-20 xl:px-0'
				ref={containerRef}
				style={{
					animationFillMode: 'both',
					animationPlayState: containerInViewPort ? 'running' : 'paused'
				}}>
				<Div
					as='section'
					className='xxl:basis-2/3 w-full space-y-10 sm:space-y-8 sm:text-center md:text-center lg:basis-2/3 xl:basis-2/3'
					id='faqs'>
					<SplitText
						className={typographyVariants({ variant: 'h1' })}
						duration={0.5}
						effect='blur'
						hoverEffect='none'
						loop={false}
						mask={false}
						rootMargin='-100px'
						splitType='chars'
						staggerFrom='start'
						tag='h1'
						text='Frequently asked questions'
						textAlign='left'
						threshold={0.1}
						trigger={containerInViewPort ? 'load' : undefined}
					/>

					<Accordion type='multiple'>
						{faqs.map((faq, index) => (
							<AccordionItem key={index} value={index.toString()}>
								<AccordionTrigger className='py-6 text-base hover:no-underline sm:text-sm'>
									{faq.question}
								</AccordionTrigger>
								<AccordionContent className='text-base sm:text-sm'>{faq.answer}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</Div>
				<Div className='bg-background flex w-full max-w-xl grow basis-1/3 transform-gpu flex-col items-stretch rounded-lg border antialiased drop-shadow-[4px_4px_16px_var(--accent)] *:antialiased'>
					<Div className='bg-accent/50 flex items-center gap-x-2 border-b px-3 py-1'>
						<svg
							className='bi bi-wechat'
							fill='var(--muted-foreground)'
							height='24'
							viewBox='0 0 16 16'
							width='24'
							xmlns='http://www.w3.org/2000/svg'>
							<path d='M11.176 14.429c-2.665 0-4.826-1.8-4.826-4.018 0-2.22 2.159-4.02 4.824-4.02S16 8.191 16 10.411c0 1.21-.65 2.301-1.666 3.036a.32.32 0 0 0-.12.366l.218.81a.6.6 0 0 1 .029.117.166.166 0 0 1-.162.162.2.2 0 0 1-.092-.03l-1.057-.61a.5.5 0 0 0-.256-.074.5.5 0 0 0-.142.021 5.7 5.7 0 0 1-1.576.22M9.064 9.542a.647.647 0 1 0 .557-1 .645.645 0 0 0-.646.647.6.6 0 0 0 .09.353Zm3.232.001a.646.646 0 1 0 .546-1 .645.645 0 0 0-.644.644.63.63 0 0 0 .098.356' />
							<path d='M0 6.826c0 1.455.781 2.765 2.001 3.656a.385.385 0 0 1 .143.439l-.161.6-.1.373a.5.5 0 0 0-.032.14.19.19 0 0 0 .193.193q.06 0 .111-.029l1.268-.733a.6.6 0 0 1 .308-.088q.088 0 .171.025a6.8 6.8 0 0 0 1.625.26 4.5 4.5 0 0 1-.177-1.251c0-2.936 2.785-5.02 5.824-5.02l.15.002C10.587 3.429 8.392 2 5.796 2 2.596 2 0 4.16 0 6.826m4.632-1.555a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0m3.875 0a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0' />
						</svg>
						<Typography className='py-2 text-center' variant='small'>
							Thread in <strong className='font-medium'>#FAQs</strong>
						</Typography>
						<Ellipsis className='stroke-muted-foreground ml-auto' />
					</Div>
					<Div
						className='scroll-fade flex h-80 max-h-80 flex-1 scrollbar-none flex-col gap-y-4 overflow-y-auto p-4 *:select-none'
						ref={chatBoxRef}>
						{faqs.map((faq, index) => (
							<Fragment key={index}>
								<Div
									className='animate-in fade-in-0 slide-in-from-bottom-4 fill-mode-both data-[viewport=visible]:running data-[viewport=invisible]:paused inline-grid auto-cols-auto place-content-end items-end gap-x-2 text-sm duration-500'
									data-viewport={chatInViewPort ? 'visible' : 'invisible'}
									style={{ animationDelay: `${index / 2 + 0.35}s` }}>
									<Avatar className='animate-in fade-in-0 col-start-2 row-start-1 duration-200'>
										<AvatarImage src={generateAvatar({ name: 'you' })} />
									</Avatar>
									<ChatBubble className='col-start-1 row-start-1' variant='success'>
										{faq.question}
									</ChatBubble>
									<Typography
										as='time'
										className='col-start-1 row-start-2 inline-flex items-center justify-end gap-x-2 text-xs'
										color='muted'
										variant='small'>
										{format(new Date(), 'p')} <CheckCheck />
									</Typography>
								</Div>
								<Div
									className='animate-in fade-in-0 slide-in-from-bottom-4 inline-grid auto-cols-auto place-content-end items-end gap-x-1 place-self-start text-sm duration-500'
									style={{
										animationDelay: `${index / 2 + 0.65}s`,
										animationFillMode: 'both',
										animationPlayState: chatInViewPort ? 'running' : 'paused'
									}}>
									<Avatar className='animate-in fade-in-0 col-start-1 row-start-1 duration-200'>
										<AvatarImage src={generateAvatar({ name: 'admin' })} />
									</Avatar>
									<ChatBubble className='col-start-2 row-start-1' variant='secondary'>
										{faq.answer}
									</ChatBubble>
									<Typography
										as='time'
										className='col-start-2 row-start-2 text-xs'
										color='muted'
										variant='small'>
										{format(new Date(), 'p')}
									</Typography>
								</Div>
							</Fragment>
						))}
					</Div>
					<Div className='h-40 p-3 select-none'>
						<Div className='bg-accent/20 animate-in fade-in-0 zoom-in-75 slide-in-from-bottom-4 [&_svg[data-slot=icon-button]:hover]:stroke-foreground [&_svg[data-slot=icon-button]]:stroke-muted-foreground flex h-full w-full flex-1 flex-col items-stretch gap-x-3 rounded-md border p-3 text-sm backdrop-blur-sm delay-200 duration-700 [&_svg[data-slot=icon-button]]:duration-200'>
							<SplitText
								className='text-foreground block h-full flex-1 basis-full'
								delay={50}
								duration={0.1}
								effect='fade'
								hoverEffect='none'
								loop={false}
								mask={false}
								rootMargin='-100px'
								splitType='chars'
								staggerFrom='start'
								tag='span'
								text='I have some question, can you help me?'
								textAlign='left'
								threshold={0.1}
								trigger={containerInViewPort ? 'load' : undefined}
							/>
							<Div className='mt-auto flex items-center gap-x-3'>
								<Div
									className='bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground inline-flex size-8 cursor-pointer items-center justify-center rounded-full duration-200'
									role='button'>
									<Plus size={20} />
								</Div>
								<SmilePlus data-slot='icon-button' size={18} />
								<AtSign data-slot='icon-button' size={18} />
								<Paperclip data-slot='icon-button' size={18} />
								<Separator className='h-4' orientation='vertical' />
								<Camera data-slot='icon-button' size={18} />
								<Mic data-slot='icon-button' size={18} />
								<Div
									className='bg-success text-success-foreground hover:bg-success/80 ml-auto inline-flex h-8 items-center gap-x-2 rounded-md p-2 duration-200'
									role='button'>
									<Send size={18} />
									<Separator className='h-4' orientation='vertical' />
									<ChevronDown size={18} />
								</Div>
							</Div>
						</Div>
					</Div>
				</Div>
			</Div>
		</Div>
	)
}

export default FAQsSection
