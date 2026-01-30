import HTMLReactParser from "html-react-parser/lib/index"
import type { Genre } from "../../types/movieType"
import { Button } from "../Button/Button"
import style from './Poster.module.scss'



interface PosterProps {
  id: number
  imageUrl: string
  title: string
  description?: string
  genres: Array<Genre>
  price?: number
}

export function Poster({id, imageUrl, title, description, genres, price}:PosterProps) {

  return(
    <div key={id} className={style.poster}>
      <img src={imageUrl} alt={title} />
      <div>
        <h4>{title}</h4>
        {description && <div>{HTMLReactParser(description)}</div>}
        <p>Genre:</p>
        {genres.map((genre: Genre) => {
          return <span>{genre.title}</span>
        })}
        {price && <p>Price: {price}kr</p>}
        <Button text="Læs mere" />
      </div>
    </div>
  )

}