
import { useState } from "react";
import {signup} from '../api/auth'
import { toast } from 'react-hot-toast';
import Footer from "../components/footer";
import { useRouter } from "next/router";
import Image from 'next/image';
import Navbar from '../components/navbar'
import truckImg from '../../public/Truck.svg'
import tagImg from '../../public/Tag.svg'
import {signUpSchema } from '../schemas/user.schema'
import {ZodError} from 'zod'
import useUser from '../stores/userStore'


type SignupData = {
  email: string,
  username: string,
  password: string
}

export default function Signup() {
  const [form, setForm] = useState<SignupData>({username: '', email: '', password: '' })
  const router = useRouter()
  const {setUserDetails} = useUser()

  const handleSignup = async () =>{
    try{
      const parsedData = signUpSchema.parse(form)
      const data = await signup(parsedData)
      localStorage.setItem("token", data.token);
      setUserDetails(data.id, data.role)
      router.push("/")
    } catch(err: any){
      if(err instanceof ZodError){
        err.issues.forEach((e) => toast.error(e.message))
        return;
      }
      console.log(err)
      const errMessage = err.response?.data?.message
      toast.error(errMessage)
    }
  }
  return (
    <>
    <Navbar isHidden={true}/>
      <div className='md:h-12 h-0 z-0' />
    <div className="w-full min-h-screen bg-(--background-color) flex justify-center items-center">
      <div className="w-full max-w-md p-6 rounded-xl border-1 border-solid h-9/10 font-(family-name:--font) border-(--border-color) bg-(--primary-color)">
      <form className="flex flex-col space-y-4" onSubmit={(e) => {e.preventDefault(); handleSignup();}}> 
        <h1 className="font-bold text-2xl">Hi Friend!</h1>
        <p>Sign up for benefits like:</p>
        <ul className="flex justify-around p-4">
          <li className="flex flex-col items-center">
            <Image src={truckImg} alt="truck"/>
            <h2>Smoother checkout</h2>
          </li>
           <li className="flex flex-col items-center">
            <Image src={tagImg} alt="tag"/>
            <h2>Exclusive deals</h2>
          </li>
        </ul>
        Username
        <input
          name="username"
          type="text"
          placeholder="John Doe"
          value={form.username}
          onChange={(e) => setForm({...form, username: e.target.value})}
          required
          className="p-3 border border-solid outline-none focus:ring focus:ring-black mt-2"
        />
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
        <button className="bg-black text-white p-4 text-xl border border-transparent hover:cursor-pointer hover:bg-white hover:text-black hover:border-black transition-all duration-300" type="submit">SIGN UP</button>
        <span className="self-center hover:underline cursor-pointer" onClick={() => router.push('/login')}>Already have an account?</span>
      </form>
    </div>
    </div>
    <Footer/>
    </>
  );
}
