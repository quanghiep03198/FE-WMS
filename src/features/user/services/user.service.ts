import type { AxiosRequestConfig } from 'axios'

import axiosInstance from '@configs/axios.config'
import type { UpdatePasswordFormValues } from '@features/account/schemas/update-password.schema'
import type { UpdateProfileFormValues } from '@features/account/schemas/update-profile.schema'
import type { IUser } from '@features/auth/types'
import type { CreateUserFormValues, UpdateUserFormValues } from '@features/user/schemas/user.schema'

export class UserService {
	static async getUsers() {
		return await axiosInstance.get<void, ResponseBody<IUser[]>>('/user')
	}

	static async createUser(payload: CreateUserFormValues) {
		return await axiosInstance.post<void, ResponseBody<unknown>, CreateUserFormValues>('/user/create', payload)
	}

	static async updateUser({ _id, ...payload }: UpdateUserFormValues) {
		return await axiosInstance.patch<void, ResponseBody<unknown>>(`/user/update/${_id}`, payload)
	}

	static async updateUserStatus({ username, is_active }: { username: string; is_active: boolean }) {
		return await axiosInstance.patch(`/user/update-status/${username}`, { is_active })
	}

	static async profile(config?: AxiosRequestConfig) {
		return await axiosInstance.get<void, ResponseBody<IUser>>('/user/profile', config)
	}

	static async updateProfile(payload: UpdateProfileFormValues) {
		return await axiosInstance.patch(`/user/profile`, payload)
	}

	static async updatePassword(payload: UpdatePasswordFormValues) {
		return await axiosInstance.patch(`/user/change-password`, payload)
	}

	static async resetPassword(id: string) {
		return await axiosInstance.patch<void, ResponseBody<{ password: string }>>(`/user/reset-password/${id}`)
	}
}
