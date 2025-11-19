import React, { useState, useEffect } from 'react'
import green from '../../../assets/img/green.png'
import './Home.scss'
import axios from 'axios'
import { FaHeart, FaSearch, FaShoppingCart } from 'react-icons/fa'
import faik from '../../../assets/img/faik.png'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { addBasket } from '../../../toolkit/product.slice'
const Home = () => {
	const [product, setProduct] = useState([])
	const dispatch = useDispatch()
	const { basket } = useSelector((s) => s.basketSlice)
	const handleAddToBasket = (productItem) => {
		const updatedBasket = [...basket, productItem]
		dispatch(addBasket(updatedBasket))
	}

	const GetProduct = async () => {
		try {
			const res = await axios.get(
				`https://api-crud.elcho.dev/api/v1/97eb9-c2cc6-fcd5e/green`
			)
			setProduct(res.data.data)
		} catch (error) {
			console.error(error)
		}
	}

	useEffect(() => {
		GetProduct()
	}, [])

	return (
		<section id='home'>
			<div className='container'>
				<div className='home'>
					<div className='home--text'>
						<h4>Welcome to GreenShop</h4>
						<h1>
							Let’s Make a Better <span>Planet</span>
						</h1>
						<p>
							We are an online plant shop offering a wide range of cheap and
							trendy plants. Use <br /> our plants to create an unique Urban
							Jungle. Order your favorite plants!
						</p>
						<button>SHOP NOW</button>
					</div>
					<img src={green} alt='' />
				</div>

				<div className='section'>
					<div className='category'>
						{product.map((el) => (
							<div key={el._id} className='category__item'>
								<h4> •{el.category}</h4>
							</div>
						))}
						<img src={faik} alt='' />
					</div>

					<div className='card'>
						{product.map((el) => (
							<div className='card--item' key={el._id}>
								<img src={el.url} alt={el.name} />

								<div className='card--item__text'>
									<div className='icons'>
										<a href=''>
											<FaHeart />
										</a>
										<a onClick={() => handleAddToBasket(el)}>
											<FaShoppingCart />
										</a>
										<a href=''>
											<FaSearch />
										</a>
									</div>
									<h3>{el.name}</h3>
									<b>{el.price} $</b>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

export default Home
