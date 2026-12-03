import { zodResolver } from '@hookform/resolvers/zod'
import { DialogContent } from '@radix-ui/react-dialog'
import { captureFeedback } from '@sentry/react'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import tw from 'tailwind-styled-components'
import { email, object, string } from 'zod'
import type { infer as Infer } from 'zod'

import { cn } from '@common/utils/cn'
import { InputFieldControl } from '@components/forms/input'
import { TextareaFieldControl } from '@components/forms/textarea'
import { Button, buttonVariants } from '@components/ui/button'
import { Dialog, DialogTrigger } from '@components/ui/dialog'
import { Form as FormProvider } from '@components/ui/form'

const bugReportSchema = object({
	email: email('Invalid email').nonempty('Email is required'),
	name: string().nonempty('Name is required'),
	message: string().optional()
})

type BugReportFormValues = Infer<typeof bugReportSchema>

const BugReportDialog: React.FC<{ eventId: string }> = ({ eventId }) => {
	const { t } = useTranslation()
	const [open, setOpen] = useState<boolean>(false)

	const form = useForm<BugReportFormValues>({
		resolver: zodResolver(bugReportSchema)
	})

	const handleSubmit = (data) => {
		captureFeedback(data, { event_id: eventId })
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger className={cn(buttonVariants({ variant: 'ghost' }))}>
				{t('ns_common:actions.report_bug')}
				<ArrowUpRight />
			</DialogTrigger>
			<DialogContent className='max-w-4xl'>
				<FormProvider {...form}>
					<Form onSubmit={form.handleSubmit(handleSubmit)}>
						<InputFieldControl label='Email' name='email' placeholder='example@email.com' type='email' />
						<InputFieldControl label='Name' name='name' placeholder='Your name' />
						<TextareaFieldControl
							label='What happened?'
							name='description'
							placeholder='I clicked to the submit button then this error come up with'
							rows={5}
						/>
						<Button type='submit'>{t('ns_common:actions.submit')}</Button>
					</Form>
				</FormProvider>
			</DialogContent>
		</Dialog>
	)
}

const Form = tw.form`space-y-6`

export default BugReportDialog
