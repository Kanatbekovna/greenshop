import { useState } from 'react'
import { Link } from 'react-router-dom'
import headerLogo from '../../../assets/img/headerLogo.svg'
import { IoIosSearch } from 'react-icons/io'
import { CiShoppingCart } from 'react-icons/ci'
import { TbLogin2 } from 'react-icons/tb'
import Authentication from '../../pages/authentication/Authentication'
import Admin from '../../pages/admin/Admin'
import './Header.scss'

const Header = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isAdminOpen, setIsAdminOpen] = useState(false)

  const handleCloseAuth = () => setIsAuthOpen(false)
  const handleLoginSuccess = () => {
    setIsAuthOpen(false)
    setIsAdminOpen(true)
  }

  return (
    <header id='header'>
      <div className='container'>
        <div className='header'>
          <img src={headerLogo} alt='Logo' />

          <div className='header--nav'>
            <Link to={'/'}>Home</Link>
            <Link to={'/shop'}>Shop</Link>
            <Link to={'/plantcare'}>Plant Care</Link>
            <Link to={'/blogs'}>Blogs</Link>

            <button className='header--nav__admin' onClick={() => setIsAuthOpen(true)}>
              Admin
            </button>
          </div>

          <div className='header--form'>
            <a href='#'>
              <IoIosSearch />
            </a>
            <Link to={'/basket'}>
              <CiShoppingCart />
            </Link>
            <div className='header--form__click'>
              <button>
                <TbLogin2 /> Login
              </button>
            </div>
          </div>
        </div>
      </div>

      {isAuthOpen && (
        <div className='modal'>
          <div className='modal__content'>
            <Authentication 
              onClose={handleCloseAuth} 
              onLoginSuccess={handleLoginSuccess} 
            />
          </div>
        </div>
      )}

      {isAdminOpen && <Admin />}
    </header>
  )
}

export default Header
