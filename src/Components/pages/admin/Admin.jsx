import React from 'react'
import './Admin.scss'
import { useState } from 'react'
import axios from 'axios'
const Admin = () => {
	const [name, setName] = useState('')
	const [price, setPrice] = useState('')
	const [url, setUrl] = useState('')
	const [description, setDescription] = useState('')
	const [category, setCategory] = useState('')
	async function AddProduct() {
		let newProduct = {
			name,
			price,
			url,
			description,
			category,
			rating: Math.floor(Math.random() * 5),
		}
		await axios.post(
			`https://api-crud.elcho.dev/api/v1/97eb9-c2cc6-fcd5e/green`,
			newProduct
		)
		setName('')
		setPrice('')
		setUrl('')
		setDescription('')
	}
	return (
		<div id='admin'>
			<div className='container'>
				<div className='admin'>
					<input
						type='text'
						placeholder='PRODUCT URL'
						onChange={(e) => setUrl(e.target.value)}
						value={url}
					/>
					<input
						type='text'
						placeholder='PRODUCT NAME'
						onChange={(e) => setName(e.target.value)}
						value={name}
					/>
					<input
						type='text'
						placeholder='PRODUCT PRICE'
						onChange={(e) => setPrice(e.target.value)}
						value={price}
					/>
					<input
						type='text'
						placeholder='PRODUCT DESCRIPTION'
						onChange={(e) => setDescription(e.target.value)}
						value={description}
					/>
					<select onChange={(e) => setCategory(e.target.value)}>
						<option value='housePlants'>House Plants</option>
						<option value='potterPlants'>Potter Plants</option>
						<option value='seeds'>Seeds</option>
						<option value='smallPlants'>Small Plants</option>
						<option value='bigPlants'>Big Plants</option>
						<option value='succulents'>Succulents</option>
						<option value='trerrariums'>Trerrariums</option>
						<option value='gardening'>Gardening</option>
						<option value='accessories'>Accessories</option>
					</select>
					<button onClick={() => AddProduct()}>ADD PRODUCT</button>
					<p>
						Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minus,
						sequi fugit impedit ad suscipit quam commodi itaque amet odit
						adipisci maxime, aspernatur debitis, enim velit iusto natus illum
						recusandae et!
					</p>
				</div>
			</div>
		</div>
	)
}

export default Admin
