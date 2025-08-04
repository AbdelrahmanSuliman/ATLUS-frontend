import { useState } from "react"
import Footer from "../components/footer"
import { toast } from 'react-hot-toast';
import { useRouter } from "next/router";
import {login} from '../api/auth'
import Navbar from '../components/navbar'
import { ZodError } from "zod";
import { loginSchema } from "@/schemas/user.schema";
import useUser from '../stores/userStore'

type FormData = {
    email: string,
    password: string
}

export default function Login(){
  const [form, setForm] = useState<FormData>({email: '', password: ''})
  const router = useRouter()
  const {setUserDetails} = useUser()

  const handleLogin = async () => {
    try {
      loginSchema.parse(form)
      const data = await login(form)
      localStorage.setItem("token", data.token)
      setUserDetails(data.id, data.role)
      router.push('/')
    } catch(err: any) {
      if(err instanceof ZodError){
        err.issues.forEach((e) => toast.error(e.message))
      }
      const errMessage = err.response?.data?.message
      toast.error(errMessage)
    }
  }

  return (
    <>
    <Navbar isHidden={true}/>
      <div className="w-full min-h-screen bg-(--background-color) flex justify-center items-center">
        <div className="w-full max-w-md p-6 rounded-xl border-1 border-solid h-9/10 font-(family-name:--font) border-(--border-color) bg-(--primary-color)">
          <form className="flex flex-col space-y-4" onSubmit={(e) => {e.preventDefault(); handleLogin();}}> 
            <h1 className="font-bold text-2xl">Welcome Back!</h1>
            Email
            <input
              name="email"
              type="text"
              placeholder="JohnDoe@gmail.com"
              value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              required
              className="p-3 border border-solid outline-none focus:ring focus:ring-black mt-2"
            />
            Password
            <input
              name="password"
              type="password"
              placeholder="******"
              value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              required
              className="p-3 border border-solid outline-none focus:ring focus:ring-black mt-2"
            />
            <button className="bg-black text-white p-4 text-xl border border-transparent hover:cursor-pointer hover:bg-white hover:text-black hover:border-black transition-all duration-300" type="submit">
              LOG IN
            </button>
            <span className="self-center hover:underline cursor-pointer" onClick={() => router.push('/signup')}>Dont have an account?</span>
          </form>
        </div>
      </div>
      <Footer/>
    </>
  )
}
