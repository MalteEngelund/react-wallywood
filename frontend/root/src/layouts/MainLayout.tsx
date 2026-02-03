import { Outlet } from "react-router";
import { NavBar } from "../components/NavBar/NavBar";
import style from './MainLayout.module.scss'
import { Footer } from "../components/Footer/Footer";
import { createRef, useEffect, useState } from "react";
import { ScrollBar } from "../components/ScrollBar/ScrollBar";

export function MainLayout() {

  const containerRef = createRef<HTMLElement>()

  const [scrollPercent, setScrollPercent] = useState<number>(0)

  useEffect(() => {
    function scrollListener() {
      const scrollY = window.scrollY

      if(!containerRef.current) return

      else {
        const maxHeight = containerRef.current.getBoundingClientRect().height - window.innerHeight

        const percent = Math.round((scrollY / maxHeight) * 100)

        setScrollPercent(percent)
      }

    }

    window.addEventListener('scroll', scrollListener)

    return () => window.removeEventListener('scroll', scrollListener)
  }, [containerRef])

  const links = [
    {name: 'home', path: '/'},
    {name: 'about', path: 'about'},
    {name: 'poster', path: 'poster'},
    {name: 'contact', path: 'contact'},
    {name: 'login', path: 'login'},
  ]


  // ref={containerRef}
  return(
    <section className={style.pageContainer} ref={containerRef} >
    <ScrollBar scrollPercent={scrollPercent} />
    
    <NavBar logoNav="WALLYWOOD" linksNav={links}  />
    <Outlet />
    <Footer />
    
    </section>
  )
}