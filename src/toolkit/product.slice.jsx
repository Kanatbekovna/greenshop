import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	basket: JSON.parse(localStorage.getItem('basket')) || [],
}
export const ProductSlice = createSlice({
	name: 'product',
	initialState,
	reducers: {
		addBasket(state, action) {
			state.basket = action.payload
			localStorage.setItem('basket', JSON.stringify(state.basket))
		},
		
	},
})
export const { addBasket } = ProductSlice.actions
export default ProductSlice.reducer
