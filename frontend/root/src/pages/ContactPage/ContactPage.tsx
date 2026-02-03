import { MessageForm } from "../../components/MessageForm/MessagePageForm";
import { Title } from "../../components/Title/Title";
import style from './ContactPage.module.scss'

export function ContactPage() {


  return(
    <>
      <Title text="Kontakt os" />
      <div className={style.messageFormContainer}>
      <MessageForm />
      </div>
    </>
  )
}