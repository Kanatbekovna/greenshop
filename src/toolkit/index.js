import { configureStore } from '@reduxjs/toolkit'
import ProductSlice from './product.slice'

export const store = configureStore({
	reducer: {
		basketSlice: ProductSlice,
	},
})
