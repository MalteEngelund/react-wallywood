import { useEffect, useState } from 'react'
import style from './HomePage.module.scss'
import parse from 'html-react-parser'
import { Title } from '../../components/Title/Title'
import curtainImage from '../../assets/images/curtain.jpg'
import type { MovieData } from '../../types/movieType'
import { Button } from '../../components/Button/Button'



export function HomePage() {

  const [movieData, setMovieData] = useState<Array<MovieData>>()

  useEffect(() => {
    const url = 'http://localhost:3000/posters?sort_key=random&limit=2&attributes=id,name,description,image'
    fetch(url)
    .then((res) => res.json())
    .then((data) => setMovieData(data))
  }, [])
  console.log(movieData);
  

  return(
    <>
      <img src={curtainImage} alt="curtain_image" className={style.curtainImage}/>
      <Title text={'Sidste nyt...'} />
      <div className={style.movieCardContainer}>
    {
      movieData && movieData.map((item) => {
        return(
          <div key={item.id} className={style.movieCard}>
            <img src={item.image} alt={item.name} width='200px'/>
            <div>
            <h4>{item.name}</h4>
            <div>{parse(item.description)}</div>
            <Button text='Læs Mere' />
            </div>
          </div>
        )
      })
    }
    </div>

    </>
  )
}