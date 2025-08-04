'use client'

import Link from "next/link";
import Image from 'next/image';
import userImg from '../../public/User.svg'
import hamburgerImg from '../../public/Bars3.svg'
import xImg from '../../public/XMark.svg'
import cartImg from '../../public/ShoppingBag.svg'
import useCart from '@/stores/cartStore'
import { isTokenValid } from '../api/auth'
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

type Props = {
  isHidden: boolean
}

export default function Navbar({ isHidden }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isScrolled, setIsScrolled] = useState<boolean>(false)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [isMounted, setIsMounted] = useState<boolean>(false)

  const { cart } = useCart()
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const loggedIn = await isTokenValid();
      setIsLoggedIn(loggedIn)
      setIsMounted(true)
    }
    checkAuth()
    const interval = setInterval(checkAuth, 3000);
    return () => clearInterval(interval);
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 1)
    handleScroll()
    document.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleNavBar = () => setIsOpen(!isOpen)

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    router.push('/login')
  }

  return (
    <>
      {isMounted && (
        <>
          <nav className={`hidden md:flex h-22 top-0 left-0 transition-colors bg-(--background-color) text-(--text-color) p-4 font-(family-name:--font) md:justify-between sm:justify-start fixed w-full ${(isScrolled && isHidden) ? 'bg-transparent' : 'bg-(--background-color)'}`}>
            <h1 className="text-xl font-bold hover:cursor-default sticky left-1/2 transform -translate-x-1/2 self-center">ATLUS</h1>
            <div className="hidden md:flex space-x-6 pl-6 pr-6 pt-4 pb-4 w-full justify-between">
              <div className="flex space-x-6">
                <Link href="/" className="hover:scale-110 transition-transform duration-200">Home</Link>
                <Link href="/contact" className="hover:scale-110 transition-transform duration-200">Contact</Link>
              </div>
              <div className="flex gap-5 items-center">
                {isLoggedIn && (
                  <>
                    <Image src={userImg} onClick={() => router.push('/me')} alt="User" className="hover:cursor-pointer hover:scale-110 transition-transform duration-200" />
                    <Link href="/login" className="hover:scale-110 transition-transform duration-200" onClick={() =>  handleLogout()}>Log Out</Link>

                  </>
                )}
                {!isLoggedIn && (
                  <>
                    <div className="hover:scale-110 transition-transform duration-200"><Link href='/login'>Login</Link></div>
                    <div className="border-r-2" />
                    <div className="hover:scale-110 transition-transform duration-200"><Link href="/signup">Signup</Link></div>
                    <div className="border-r-2" />
                  </>
                )}
                <Image src={cartImg} onClick={() => router.push('/checkout')} alt="Cart" className="hover:cursor-pointer hover:scale-110 transition-transform duration-200" />
                {cart.length}
              </div>
            </div>
          </nav>

          <nav className="md:hidden bg-(--background-color) text-(--text-color) p-4 font-(family-name:--font) flex items-center justify-between sticky top-0 w-full">
            <div className="flex items-center right-0.5 left-0.5 -translate-0.5 ">
              <Image src={hamburgerImg} alt="hamburger" onClick={toggleNavBar} className="cursor-pointer" />
            </div>

            <div className="absolute left-1/2 transform -translate-x-1/2 text-xl font-bold">
              ATLUS
            </div>

            <div className="w-6" />

            <div
              className={`fixed top-0 left-0 w-64 h-screen bg-(--background-color) shadow-lg transform transition-transform duration-300 z-40 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
              <div className="flex flex-col items-start justify-start p-4 space-y-6">
  <Image src={xImg} alt="x-mark" onClick={toggleNavBar} className="cursor-pointer" />
        <h1 className="text-xl font-bold">Menu</h1>
        <Link href="/" onClick={toggleNavBar}>Home</Link>
        <Link href="/checkout" onClick={toggleNavBar}>Checkout</Link>
        <Link href="/contact" onClick={toggleNavBar}>Contact</Link>

        {isLoggedIn ? (
          <>
            <button onClick={() => { router.push("/me"); toggleNavBar(); }}>
              Account
            </button>
            <button onClick={() => { handleLogout(); toggleNavBar(); }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" onClick={toggleNavBar}>Log in</Link>
            <Link href="/signup" onClick={toggleNavBar}>Sign up</Link>
          </>
        )}
      </div>

            </div>
          </nav>
        </>
      )}
    </>
  )
}
