import React, { useState } from 'react'
import { FcGoogle } from 'react-icons/fc'
import { FaFacebook } from 'react-icons/fa'
import { useAuth } from '../../../context/AuthContext'
import './Authentication.scss'

const Authentication = ({ onClose, onLoginSuccess }) => {
  const [activeTab, setActiveTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, register } = useAuth()

  const handleSubmit = async () => {
    try {
      if (activeTab === 'login') {
        await login(email, password)
        alert('The entrance is completed ✅')
      } else {
        await register(email, password)
        alert('Registration is successful ✅')
      }
      onLoginSuccess() 
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className='auth'>
      <div className='auth__container'>
        <button className='auth__close' onClick={onClose}>
          ✕
        </button>

        <h2 className='auth__title'>
          <span
            className={activeTab === 'login' ? 'active' : ''}
            onClick={() => setActiveTab('login')}
          >
            Login
          </span>{' '}
          |{' '}
          <span
            className={activeTab === 'register' ? 'active' : ''}
            onClick={() => setActiveTab('register')}
          >
            Register
          </span>
        </h2>

        <p className='auth__subtitle'>
          Enter your username and password to {activeTab}.
        </p>

        <div className='auth__form'>
          <input
            type='email'
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='auth__input'
          />
          <input
            type='password'
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='auth__input'
          />

          {activeTab === 'login' && (
            <a href='#' className='auth__forgot'>
              Forgot Password?
            </a>
          )}

          <button className='auth__btn auth__btn--main' onClick={handleSubmit}>
            {activeTab === 'login' ? 'Login' : 'Register'}
          </button>
        </div>

        <div className='auth__divider'>
          <span>Or login with</span>
        </div>

        <div className='auth__socials'>
          <button className='auth__btn auth__btn--social'>
            <FcGoogle size={20} /> Login with Google
          </button>
          <button className='auth__btn auth__btn--social fb'>
            <FaFacebook size={20} /> Login with Facebook
          </button>
        </div>
      </div>
    </div>
  )
}

export default Authentication
