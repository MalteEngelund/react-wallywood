import style from './Title.module.scss'

interface TitleProps {
  text: string
  id?: string
}

export function Title({ text, id }: TitleProps) {
  return <h3 className={style.titleStyle} id={id}>{text}</h3>
}