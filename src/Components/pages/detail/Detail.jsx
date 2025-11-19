import React from 'react'
import './Detail.scss'
import { useSelector } from 'react-redux'
const Detail = () => {
	const { basket } = useSelector((s) => s.basketSlice)
	return (
		<div id='detail'>
			<div className='container'>
				<div className='detail'>
                    
                </div>
			</div>
		</div>
	)
}
export default Detail
