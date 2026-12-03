import { useQuery } from '@tanstack/react-query'

import axiosInstance from '@configs/axios.config'
import type { IProductSpecification } from '@features/product-specification/types'

export enum ProductSpecificationQueryKey {
	PRODUCT_SPECIFICATION = 'PRODUCT_SPECIFICATION'
}

export const useGetProductSpecsQuery = () => {
	return useQuery({
		queryKey: [ProductSpecificationQueryKey.PRODUCT_SPECIFICATION],
		queryFn: async () =>
			await axiosInstance.get<void, ResponseBody<IProductSpecification[]>>('/product-specification'),
		select: (response) => response.metadata,
		meta: { persist: true }
	})
}
