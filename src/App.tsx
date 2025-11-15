import './App.css'
import Home from './pages/Home'
import Cart from './pages/Cart'
import About from './pages/About'
import Login from './pages/Login'
import Profile from './pages/Profile'
import PrivateRoute from './lib/PrivateRoute'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Button } from './components/ui/button'
import { AuthProvider } from './context/AuthProvider'
import { useAuth } from './hooks/useAuth'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from './components/ui/dropdown-menu'
import ThemeToggle from './components/ThemeToggle'
import Favorite from './pages/Favorite'

function Header() {
  const { token, logout } = useAuth()
  
  return (
    <div className='min-w-full flex flex-col'>
      <div className='flex flex-row justify-center bg-slate-50 dark:bg-slate-900'>
        <div className='max-w-7xl w-full flex flex-row items-center justify-between px-4'>
          <Link to='/' className='-mt-1 md:-mt-2'>
            <h2 className='text-[32px] md:text-[40px] font-bold text-slate-900 dark:text-slate-50'>Logo</h2>
          </Link>
          <div className='flex flex-row items-center gap-2 md:gap-6'>
            <div className='flex flex-row md:gap-4'>
              <Button className='rounded-none py-8 md:py-9 bg-transparent hover:bg-slate-200 dark:hover:bg-slate-800' asChild>
                <Link to='/'>
                  <span className='text-md md:text-lg font-semibold text-slate-900 dark:text-slate-50'>Home</span>
                </Link>
              </Button>
              <Button className='rounded-none py-8 md:py-9 bg-transparent hover:bg-slate-200 dark:hover:bg-slate-800' asChild>
                <Link to='/about'>
                  <span className='text-md md:text-lg font-semibold text-slate-900 dark:text-slate-50'>About</span>
                </Link>
              </Button>
            </div>
            {token ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className='bg-transparent hover:bg-transparent' asChild>
                    <div>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-10 text-slate-800 dark:text-slate-50">
                        <path fill-rule="evenodd" d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" clip-rule="evenodd" />
                      </svg>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <Link to='/profile'>
                        <div className='flex flex-row gap-2 items-center'>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5 text-slate-700 dark:text-slate-100">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          <span className='text-md text-slate-700 dark:text-slate-100'>Profile</span>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link to='/favorite'>
                        <div className='flex flex-row gap-2 items-center'>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5 text-slate-700 dark:text-slate-100">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                          </svg>
                          <span className='text-md text-slate-700 dark:text-slate-100'>Favorite</span>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout}>
                      <div className='flex flex-row gap-2 items-center'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 text-rose-600">
                          <path fill-rule="evenodd" d="M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6ZM5.78 8.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 0 0 0 1.06l3 3a.75.75 0 0 0 1.06-1.06l-1.72-1.72H15a.75.75 0 0 0 0-1.5H4.06l1.72-1.72a.75.75 0 0 0 0-1.06Z" clip-rule="evenodd" />
                        </svg>
                        <span className='text-md font-semibold text-rose-600'>Logout</span>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant='outline' className='rounded-md py-4 md:py-5 bg-transparent hover:bg-slate-200 dark:hover:bg-slate-800 border-2' asChild>
                <Link to='/login'>
                  <span className='text-md md:text-lg font-semibold text-slate-900 dark:text-slate-50'>Login</span>
                </Link>
              </Button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/about' element={<About />} />
          <Route path='/login' element={<Login />} />
          <Route path='/profile' element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } />
          <Route path='/favorite' element={
            <PrivateRoute>
              <Favorite />
            </PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
