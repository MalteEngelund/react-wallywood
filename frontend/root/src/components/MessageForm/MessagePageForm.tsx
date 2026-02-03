import { useForm, type SubmitHandler } from "react-hook-form";
import style from './MessagePageForm.module.scss'
import { z } from 'zod'
import { zodResolver } from "@hookform/resolvers/zod";

// react-hook-form
// hookform/resolvers    resolver zod validering
// tutorial: https://www.youtube.com/watch?v=cc_xmawJ8Kg

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  textAreaMessage: z.string()
    .regex(/^[a-zA-Z0-9\s.,!?'-]*$/, "Message cannot contain special characters")
    .optional()
})

/*
håndteres af zod
type FormFields = {
  email: string
  password: string
} */

type FormFields = z.infer<typeof schema>  


export function MessageForm() {

  const { register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    resolver: zodResolver(schema)
  })

  const onSubmit: SubmitHandler<FormFields> = async (data) => {

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log(data);
      
    } catch (error) {
      setError("root", {
        message: "this email is already taken",
      })
    }

    
  }


  return (
    <form action="" className={style.messageForm} onSubmit={handleSubmit(onSubmit)}>

      <label htmlFor="name">Dit navn:</label>
      <input {...register("name")}
      type="text"
      id="name"
      />
      {errors.name && <div className={style.formError}>{errors.name.message}</div>}
      
      <label htmlFor="email">Din email:</label>
      <input {...register("email")}
        type="text" placeholder="email"
        id="email"
         />

      {errors.email && <div className={style.formError}>{errors.email.message}</div>}
      
      <label htmlFor="besked">Din besked:</label>
      <textarea {...register("textAreaMessage")} id="besked" />
      {errors.textAreaMessage && <div className={style.formError}>{errors.textAreaMessage.message}</div>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Loading..." : "Submit"}
      </button>
      {errors.root && <div className={style.formError}>{errors.root.message}</div>}
    </form>
  )

}