import { Route, Routes } from 'react-router-dom'
import Admin from './Components/pages/admin/Admin'
import Blogs from './Components/pages/blogs/Blogs'
import Carel from './Components/pages/carel/Carel'
import Home from './Components/pages/home/Home'
import Shop from './Components/pages/shop/Shop'
import Header from './Components/layout/Header/Header'
import Footer from './Components/layout/footer/Footer'
import Authentication from './Components/pages/authentication/Authentication'
import Basket from './Components/pages/basket/Basket'

const App = () => {
	let routes = [
		{
			id: 1,
			path: '/',
			element: <Home />,
		},
		{
			id: 2,
			path: '/shop',
			element: <Shop />,
		},
		{
			id: 3,
			path: '/plantcare',
			element: <Carel />,
		},
		{
			id: 4,
			path: '/blogs',
			element: <Blogs />,
		},
		{
			id: 5,
			path: '/admin',
			element: <Admin />,
		},
		{
			id: 6,
			path: '/basket',
			element: <Basket />,
		},
	]
	return (
		<div>
			<Header />
			<Routes>
				{routes.map((el) => (
					<Route element={el.element} path={el.path} key={el.id} />
				))}
			</Routes>
			{/* <Footer/> */}
		</div>
	)
}

export default App
