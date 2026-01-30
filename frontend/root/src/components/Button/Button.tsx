import style from './Button.module.scss'


interface ButtonProps {
  text: string
}

export function Button({text}:ButtonProps) {

  return(
    <button className={style.mainButton}>{text}</button>
  )

}