import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addBasket } from '../../../toolkit/product.slice'
import './Basket.scss'
import { AiOutlineDelete } from 'react-icons/ai'

const Basket = () => {
	const { basket } = useSelector((s) => s.basketSlice)
	console.log(basket)

	const dispatch = useDispatch()

	const handleQuantityChange = (item, type) => {
		const updatedBasket = basket.map((i) =>
			i._id === item._id
				? {
						...i,
						quantity:
							type === 'increase'
								? i.quantity + 1
								: Math.max(i.quantity - 1, 1),
				  }
				: i
		)
		dispatch(addBasket(updatedBasket))
	}
	const deleteId = (cartId) => {
		const updatedBasket = basket.filter((el) => el._id !== cartId)
		dispatch(addBasket(updatedBasket))
	}

	return (
		<div className='basket'>
			<div className='basket__header'>
				<div>Products</div>
				<div>Price</div>
				<div>Quantity</div>
				<div>Total</div>
			</div>

			{basket.map((item) => (
				<div className='basket__row' key={item._id}>
					<div className='basket__product'>
						<img src={item.url} alt={item.name} />
						<div className=' text'>
							<p>{item.name}</p>
							<p>SKU: {item.sku}</p>
						</div>
					</div>
					<div className='price'>${item.price}</div>
					<div className='basket__quantity'>
						<button onClick={() => handleQuantityChange(item, 'decrease')}>
							-
						</button>
						<span>{item.quantity}</span>
						<button onClick={() => handleQuantityChange(item, 'increase')}>
							+
						</button>
					</div>
					<div className='basket__total'>${item.price * item.quantity}</div>
					<button onClick={() => deleteId(item._id)}>
						<AiOutlineDelete />
					</button>
				</div>
			))}
		</div>
	)
}

export default Basket
