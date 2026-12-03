import { Check, LoaderCircle, Undo } from 'lucide-react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { cn } from '@common/utils/cn'
import { Div } from '@components/customs/div'
import { Button } from '@components/ui/button'

type FormSubmissionProps = {
	isPending: boolean
	isError: boolean
}

const FormSubmission: React.FC<FormSubmissionProps> = ({ isPending, isError }) => {
	const { t } = useTranslation()
	const { reset } = useFormContext()

	return (
		<Div className='grid grid-cols-2 gap-x-2'>
			<Button disabled={isPending} size='lg' type='submit'>
				{isPending ? (
					<LoaderCircle className={cn(isPending && 'animate-spin')} />
				) : (
					<Check className={cn(isPending && 'animate-spin')} />
				)}
				{isError ? t('ns_common:actions.retry') : t('ns_common:actions.submit')}
			</Button>
			<Button disabled={isPending} size='lg' type='button' variant='outline' onClick={() => reset()}>
				<Undo />
				{t('ns_common:actions.reset')}
			</Button>
		</Div>
	)
}

export default FormSubmission
