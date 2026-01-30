import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { NavBar } from './components/NavBar/NavBar'
import { Footer } from './components/Footer/Footer'
import { HomePage } from './pages/HomePage/HomePage'
import { MainLayout } from './layouts/MainLayout'
import { AboutPage } from './pages/AboutPage/AboutPage'
import { PosterPage } from './pages/PosterPage/PosterPage'
import { ContactPage } from './pages/ContactPage/ContactPage'
import { LoginPage } from './pages/LoginPage/LoginPage'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/poster' element={<PosterPage />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/login' element={<LoginPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
