import { useMutation, useQuery } from '@tanstack/react-query'

import { UserService } from '@features/user/services/user.service'

export enum UserQueryKeys {
	USERS = 'USERS'
}

export const useGetUsersQuery = () => {
	return useQuery({
		queryKey: [UserQueryKeys.USERS],
		queryFn: UserService.getUsers,
		select: (response) => response.metadata
	})
}

export const useCreateUserMutation = () => {
	return useMutation({
		meta: { invalidates: [[UserQueryKeys.USERS]] },
		mutationFn: UserService.createUser
	})
}

export const useUpdateUserMutation = () => {
	return useMutation({
		meta: { invalidates: [[UserQueryKeys.USERS]] },
		mutationFn: UserService.updateUser
	})
}

export const useUpdateUserStatusMutation = () => {
	return useMutation({
		meta: { invalidates: [[UserQueryKeys.USERS]] },
		mutationFn: UserService.updateUserStatus
	})
}

export const useDeleteUserMutation = () => {}

export const useResetUserPasswordMutation = (onPasswordReset: (password: string) => void) => {
	return useMutation({
		gcTime: 0,
		retry: false,
		mutationFn: async (id: string) => {
			const { metadata } = await UserService.resetPassword(id)
			if (typeof metadata?.password !== 'string' || metadata.password.length === 0) {
				throw new Error('Invalid password reset response')
			}
			// Keep the password out of the mutation cache.
			onPasswordReset(metadata.password)
		}
	})
}
