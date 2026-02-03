import { useState } from "react"

import { useFetch } from "../../hooks/useFetch"
import { Grid } from "../../components/Grid/Grid"
import { GenreSelect } from "../../components/GenreSelect/GenreSelect"
import { Poster } from "../../components/Poster/Poster"
import type { MovieData } from "../../types/movieType"
import { Dropdown } from "../../components/Dropdown/Dropdown"
import { Title } from "../../components/Title/Title"
import style from './PosterPage.module.scss'





  export function PosterPage() {
    const [selectedGenre, setSelectedGenre] = useState<string>('komedie')
    const [selectedSort, setSelectedSort] = useState<string>('asc')


  let sort_Key = 'random';
  let sort_Direction = 'asc';

  if (selectedSort === 'name') {
    sort_Key = 'name';
    sort_Direction = 'asc';
  } else if (selectedSort === 'asc' || selectedSort === 'desc') {
    sort_Key = 'price';
    sort_Direction = selectedSort;
  }
    

    const { data, isLoading, error } = useFetch<Array<MovieData>>(
      `http://localhost:3000/posters/list_by_genre/${selectedGenre}?sort_key=${sort_Key}&sort_direction=${sort_Direction}`,
    )

    if (isLoading) {
      return <h1>Loading data... {error}</h1>
    }

    if (error) {
      return <h1>Error: {error}</h1>
    }
  
    return(
      <>
        <header className={style.plakaterHeader}>
          <Title text="Plakater"/>
          <Dropdown setSelectedSort={setSelectedSort} selectedSort={selectedSort} id="genreDropdown" />
        </header>
        <Grid gap={32} gtc={'1fr 4fr'}>
          <GenreSelect setSelectedGenre={setSelectedGenre} />
  
          <Grid gtc={'1fr 1fr 1fr'} gap={32}>
            {data?.map((item) => {
              return (
                <Poster key={item.id} price={item.price} imageUrl={item.image} id={item.id} genres={item.genres} title={item.name} />
              )
            })}
          </Grid>
        </Grid>
      </>
    )
  
  }

