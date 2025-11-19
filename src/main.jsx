import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { Provider } from 'react-redux'
import { store } from './toolkit/index.js'

createRoot(document.getElementById('root')).render(
	<BrowserRouter>
		<AuthProvider>
			<Provider store={store}>
				<App />
			</Provider>
		</AuthProvider>
	</BrowserRouter>
)
