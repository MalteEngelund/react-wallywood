import { useForm, type SubmitHandler } from "react-hook-form";
import style from './ContactPageForm.module.scss'
import { z } from 'zod'
import { zodResolver } from "@hookform/resolvers/zod";

// react-hook-form
// hookform/resolvers    resolver zod validering
// tutorial: https://www.youtube.com/watch?v=cc_xmawJ8Kg

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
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


export function ContactPageForm() {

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
    <form action="" className={style.formV2} onSubmit={handleSubmit(onSubmit)}>

      <input {...register("email")}
        type="text" placeholder="email" />

      {errors.email && <div className={style.formError}>{errors.email.message}</div>}
      
      <input {...register("password")}
      type="password"
      placeholder="password"
      />
      {errors.password && <div className={style.formError}>{errors.password.message}</div>}

      <textarea {...register("textAreaMessage")} placeholder="Your message" />
      {errors.textAreaMessage && <div className={style.formError}>{errors.textAreaMessage.message}</div>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Loading..." : "Submit"}
      </button>
      {errors.root && <div className={style.formError}>{errors.root.message}</div>}
    </form>
  )

}