import { Div } from '@components/customs/div'
import type Pagination from '@components/customs/pagination'
import type { IDefectiveGoods } from '@features/defective-goods/types'
import type { UseQueryResult } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { LoaderCircle } from 'lucide-react'
import React from 'react'

import EmptySection from './emtpy-section'
import InfoCard from './info-card'

type DataListProps = Pick<UseQueryResult<Pagination<IDefectiveGoods>, AxiosError<unknown, any>>, 'data' | 'isLoading'>

const DataList: React.FC<DataListProps> = ({ isLoading, data }) => {
	return isLoading ? (
		<Div className='h-full flex-1 place-content-center place-items-center'>
			<LoaderCircle className='animate-spin' size={18} />
		</Div>
	) : Array.isArray(data?.data) && data?.totalDocs > 0 ? (
		<Div className='space-y-4 overflow-y-scroll p-4 group-data-[state=open]:p-0'>
			{Array.isArray(data?.data) &&
				data.data.map((item) => {
					return <InfoCard data={item} key={item._id} />
				})}
		</Div>
	) : (
		<EmptySection />
	)
}

DataList.displayName = 'DataList'

export default DataList
