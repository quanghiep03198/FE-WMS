import { useRouter } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

import { AuthService } from '@features/auth/services/auth.service'

export default function Unauthorized({ reset }: ErrorComponentProps) {
	const router = useRouter()

	router.invalidate().finally(() => {
		reset()
		AuthService.logout()
	})

	return null
}
