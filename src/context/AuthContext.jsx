import { createContext, useContext } from 'react'
import {
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../fireBase'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
	const register = async (email, password) => {
		return createUserWithEmailAndPassword(auth, email, password)
	}
	const login = async (email, password) => {
		return signInWithEmailAndPassword(auth, email, password)
	}

	return (
		<AuthContext.Provider value={{ register, login }}>
			{children}
		</AuthContext.Provider>
	)
}
