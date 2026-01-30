import { Outlet } from "react-router";
import { NavBar } from "../components/NavBar/NavBar";
import style from './MainLayout.module.scss'
import { Footer } from "../components/Footer/Footer";

export function MainLayout() {

  const links = [
    {name: 'home', path: '/'},
    {name: 'about', path: 'about'},
    {name: 'poster', path: 'poster'},
    {name: 'contact', path: 'contact'},
    {name: 'login', path: 'login'},
  ]

  return(
    <section className={style.pageContainer}>

    
    <NavBar logoNav="WALLYWOOD" linksNav={links} />
    <Outlet />
    <Footer />
    
    </section>
  )
}