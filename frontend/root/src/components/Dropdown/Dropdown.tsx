import type { SetStateAction } from "react"
import style from './Dropdown.module.scss'

interface DropdownProps {
  setSelectedSort: React.Dispatch<SetStateAction<string>>
  selectedSort?: string
  id?: string
}

export function Dropdown({ setSelectedSort, id }:DropdownProps) {
  
  
  return(
    <select id={id} className={style.dropdownStyle} onChange={(event) => setSelectedSort(event.target.value)}>
      <option defaultValue={'asc'}>Sorter efter</option>
      <option value="asc">Pris - stigende</option>
      <option value="desc">Pris - faldene</option>
      <option value="name">Titel</option>
    </select>
  )
}