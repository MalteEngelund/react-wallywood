import { Children } from "react";
import style from './FigureSection.module.scss'


interface FigureSectionProps {
  children: React.ReactNode
  imgUrl: string
}


export function FigureSection({ children, imgUrl }:FigureSectionProps) {

  return(
    <figure className={style.figureStyle}>
      <figcaption>
        {children}
      </figcaption>
      <img src={imgUrl} alt="" />
    </figure>
  )
}