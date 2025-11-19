import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
const firebaseConfig = {
	apiKey: 'AIzaSyDaZ_9inYyfMzQqYND0YbKW7JbdGsQnDAs',
	authDomain: 'green-6eaea.firebaseapp.com',
	projectId: 'green-6eaea',
	storageBucket: 'green-6eaea.firebasestorage.app',
	messagingSenderId: '158809337420',
	appId: '1:158809337420:web:483557b1f7467b338dcee9',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export default app
