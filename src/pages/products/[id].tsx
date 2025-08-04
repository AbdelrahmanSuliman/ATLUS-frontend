"use client"

import { useRouter } from 'next/router'
import { toast } from 'react-hot-toast';

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { getProductById } from '@/api/products'
import Navbar from '../../components/navbar'
import Footer from '../../components/footer'
import FadeInWrapper from '../../components/fadeInWrapper'
import minusImg from '../../../public/Minus.svg'
import checkImg from '../../../public/Check.svg'
import plusImg from '../../../public/Plus.svg'
import useCart from '@/stores/cartStore'
import {ProductType} from '../../types/product.type'

export default function Product() {
  const [product, setProduct] = useState<ProductType>()
  const router = useRouter()
  const { id } = router.query
  const [quantity, setQuantity] = useState<number>(0)
  const {addToCart, cart} = useCart()
  

  useEffect(() => {
    if (!id) return
    const fetchProduct = async () => {
      try {
        const productDetails: ProductType = await getProductById(Number(id))
        setProduct(productDetails)
      } catch (err) {
        console.log(err)
      }
    }
    fetchProduct()
  }, [id])

  useEffect(() => {
    console.log(JSON.stringify(cart, null, 2))
  }, [cart])


  if (!product) return <div>Loading...</div>

  return (
    <>
      <Navbar isHidden={false} />
      <div className='h-20 md:h-24' /> 
      <div className="w-full flex flex-col md:flex-row items-center md:items-start px-6 pb-12 gap-y-12 md:gap-x-20 font-sans">
        <FadeInWrapper duration={0.8}>
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={700}
            height={700}
            className="rounded-lg object-cover"
          />
        </FadeInWrapper>
        <FadeInWrapper duration={1}>
          <div className='flex flex-col space-y-6 md:w-xl w-full'>
            <h1 className='text-4xl md:text-5xl font-bold'>{product.name}</h1>
            <h2 className='text-xl md:text-2xl font-light'>{product.description}</h2>
            <h3 className='text-lg md:text-xl font-bold'>${product.price}</h3>
            <div className='flex flex-row gap-4 justify-between p-6 border w-full md:max-w-1/2'>
              <Image
                src={minusImg}
                alt='minus'
                className={`${quantity === 0 ? 'opacity-40' : 'opacity-100 hover:cursor-pointer'}`}
                onClick={() => {if(quantity > 0) setQuantity(quantity - 1)}}
                />
                <span>{quantity}</span>
                <Image
                src={plusImg}
                alt='minus'
                className={`hover:cursor-pointer $`}
                onClick={() => setQuantity(quantity + 1)}
                />
            </div>
            <button 
            onClick={() => {if(quantity > 0) {addToCart(product, quantity); toast.success("Product added succesfully",{position: "bottom-right"})}
            }}
            className="w-full bg-black text-white py-4 px-6 text-lg border border-transparent hover:bg-white hover:text-black hover:border-black hover:cursor-pointer transition-all duration-300">
              ADD TO CART
            </button>
            <ul className='flex flex-col gap-4 mt-10'>
              <div className='flex gap-2'><Image src={checkImg} alt='check image'/>Easy and fast refunds within a month</div>
              <div className='flex gap-2'><Image src={checkImg} alt='check image'/>Fast delivery and shipping</div>
              <div className='flex gap-2'><Image src={checkImg} alt='check image'/>Secure online payment</div>
            </ul>
          </div>
        </FadeInWrapper>
      </div>
      <Footer/>
    </>
  )
}
