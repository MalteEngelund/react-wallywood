
import { useContext, useState } from 'react'
import { Grid } from '../../components/Grid/Grid'
import { Input } from '../../components/InputC/InputC'
import { Submit } from '../../components/SubmitButton/SubmitButton'
import { AuthContext } from '../../context/AuthContext'
import style from './LoginPage.module.scss'
import { Title } from '../../components/Title/Title'

export function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const { userData, setUserData } = useContext(AuthContext)

  function postLogin(e: React.SubmitEvent) {
    e.preventDefault()
    // Gem input values
    const userName = e.target.email.value
    const passWord = e.target.password.value

    // Opret body (URLSearchParams)
    const body = new URLSearchParams()

    // append input values til body
    body.append('username', userName)
    body.append('password', passWord)

    const url = 'http://localhost:3000/login'

    // POST body til backend server og håndter response (success/error)
    fetch(url, { method: 'POST', body: body })
      .then((res) => res.json())
      .then((data) => {
        setUserData(data)
        setError('')
      })
      .catch((error) => {
        console.error('Error logging in: ', error)
        setError('Der opstod en fejl - prøv igen')
      })
  }

  console.log('UserData: ', userData)

  return (
    <>
    <Title text='Login' />
      {userData && (
        <b>
          Velkommen {userData.user.firstname} {userData.user.lastname}
        </b>
      )}
      {error && <b>{error}</b>}
      <form style={{ width: '30vw' }} className={style.loginForm} onSubmit={(e) => postLogin(e)}>
          <label htmlFor="">Brugernavn</label>
          <Input type='text' name='Brugernavn' />
          <label htmlFor="">password</label>
          <Input type='password' name='password' />
          <Submit value='Login' />
      </form>
    </>
  )
}