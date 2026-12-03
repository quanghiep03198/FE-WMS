import { useQuery } from '@tanstack/react-query'
import type { UseQueryOptions } from '@tanstack/react-query'
import type { AxiosError } from 'axios'

import { DepartmentService } from '@features/department/services/department.service'
import type { IDepartment } from '../types'

export enum DepartmentQueryKeys {
	ASSEMBLY_DEPARTMENT = 'ASSEMBLY_DEPARTMENT',
	SEWING_DEPARTMENT = 'SEWING_DEPARTMENT',
	WAREHOUSE_DEPT = 'WAREHOUSE_DEPARTMENT'
}

export function useGetDepartmentQuery(
	options?: Partial<
		UseQueryOptions<
			ResponseBody<IDepartment[]>,
			AxiosError<unknown, any>,
			IDepartment[],
			DepartmentQueryKeys.WAREHOUSE_DEPT[]
		>
	>
) {
	return useQuery({
		queryKey: [DepartmentQueryKeys.WAREHOUSE_DEPT],
		queryFn: DepartmentService.getWarehouseDepartments,
		meta: { persist: true },
		select: (response) => (Array.isArray(response.metadata) ? response.metadata : []),
		...options
	})
}

export const useGetAssemblyLineQuery = () => {
	return useQuery({
		queryKey: [DepartmentQueryKeys.ASSEMBLY_DEPARTMENT],
		queryFn: DepartmentService.getAssemblyLines,
		select: (response) => response.metadata,
		meta: { persist: true }
	})
}

export const useGetSewingProductLineQuery = () => {
	return useQuery({
		queryKey: [DepartmentQueryKeys.SEWING_DEPARTMENT],
		queryFn: DepartmentService.getSewingDepartments,
		select: (response) => response.metadata,
		meta: { persist: true }
	})
}
