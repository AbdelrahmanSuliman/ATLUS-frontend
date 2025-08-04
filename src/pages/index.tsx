'use client'

import NavBar from '../components/navbar'
import Footer from '../components/footer'
import FadeInWrapper from '../components/fadeInWrapper'
import { useEffect, useState } from 'react'
import { getAllProducts } from '../api/products'
import {ProductType, Collection} from '../types/product.type'
import ProductCard from '../components/productCard'


export default function Home() {
  const [products, setProducts] = useState<ProductType[]>([])
  const [filteredProducts, setFilteredProducts] = useState<ProductType[]>([])
  const [collection, setCollection] = useState("all")
  const [priceFilter, setPriceFilter] = useState<'lowToHigh' | 'highToLow'>()

  
  useEffect(() => {
    const fetchProducts = async () => {
      try{
        const prod = await getAllProducts()
        setProducts(prod)
        setFilteredProducts(prod)
      } catch (err){
        console.log(err)
      }
    }
    fetchProducts()
  }, [])

  const handleCollectionChange = (e: any) => {
    setCollection(e.target.value)
  }

  const handlePriceChange = (e: any) => {
    setPriceFilter(e.target.value)
  }

  useEffect(() => {
    let filtered = [...products] 

    if (collection === 'summer') {
      filtered = filtered.filter((prod) => prod.collection === Collection.SUMMER)
    } else if (collection === 'winter') {
      filtered = filtered.filter((prod) => prod.collection === Collection.WINTER)
    }

    if (priceFilter === 'lowToHigh') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (priceFilter === 'highToLow') {
      filtered.sort((a, b) => b.price - a.price)
    }

    setFilteredProducts(filtered)
  }, [collection, priceFilter, products])




  useEffect(() => console.log(products), [products])
  return (
    <>
      <NavBar isHidden={true}/>
      <div className='md:h-22 h-0'/>
      <div className='w-full min-w-full bg-(--background-color)'>
        <section className='flex flex-col justify-center content-center'>
          <FadeInWrapper scroll={false} duration={0.6}>
        <img
          src='/pexels-cottonbro-6626999.jpg'
          alt='Summer collection'
          className='object-cover'
        />
      </FadeInWrapper>

        </section>

        <section className='font-(family-name:--font) flex flex-col items-center p-4'>
          <h1 className='text-center text-6xl font-thin p-2 mb-6 mt-6 '>
            CHECK OUT OUR COLLECTIONS
          </h1>

          <FadeInWrapper>
            <div className='flex flex-col lg:flex-row justify-around w-full items-center p-6 gap-6'>
              <img
                className='w-full lg:w-140 self-center rounded-xl shadow-xl lg:mr-40 object-cover'
                src='/summer.jpg'
                alt='summer'
              />
              <div className='flex-col flex'>
                <FadeInWrapper duration={0.8}>
                  <span className='text-6xl font-extrabold'>
                    OUR HOTTEST SUMMER COLLECTION YET
                  </span>
                </FadeInWrapper>
                <p className='p-2 text-4xl'>
                  Step into the vibrant spirit of summer with eye-catching colors, lightweight breathable fabrics, and a bold sense of style that turns every moment into a statement.
                </p>
              </div>
            </div>
          </FadeInWrapper>
          <FadeInWrapper>
          <div className='flex flex-col-reverse lg:flex-row justify-around w-full items-center p-6'>
            <div className='flex-col flex mt-6 lg:mt-0'>
              <FadeInWrapper duration={0.8}>
                <span className='text-6xl font-extrabold'>
                  COLD NEVER LOOKED THIS GOOD
                </span>
              </FadeInWrapper>
              <p className='p-2 text-4xl'>
                Embrace the crisp winter air wrapped in luxurious layers, indulgent textures, and effortlessly timeless pieces designed to keep you warm and stylish all season long.
              </p>
            </div>
            <img
              className='w-full lg:w-140 self-center rounded-xl shadow-xl lg:ml-40 object-cover'
              src='/winter.jpg'
              alt='winter'
            />
          </div>
        </FadeInWrapper>
        <h1 className='text-6xl font-thin p-4 text-pretty text-center mt-4'>FALL IN LOVE WITH YOUR NEXT OUTFIT</h1>
        </section>
        <section className='flex flex-row flex-wrap p-6'>
          <div className='flex flex-col p-6 w-full md:w-1/4 '>
            <ul className='p-6 flex flex-col gap-4 font-(family-name:--font)'>
              <span className='text-2xl'>Collections</span>
              <div>
                <input type='radio' id='all' name='collection' value='all' onChange={(e) => handleCollectionChange(e)}/>
                <label htmlFor='all' className='p-2'>All</label>
              </div>

              <div>
                <input type='radio' id='summer' value='summer' name='collection' onChange={(e) => handleCollectionChange(e)}/>
                <label htmlFor='summer' className='p-2'>Summer</label>
              </div>

              <div>
                <input type='radio' id='winter'value='winter' name='collection' onChange={(e) => handleCollectionChange(e)}/>
                <label htmlFor='winter' className='p-2'>Winter</label>
              </div>
            </ul>
            <ul className='p-6 flex flex-col gap-4 font-(family-name:--font)'>
              <span className='text-2xl'>Price</span>
              <div>
                <input type='radio' id='lowToHigh' name='price-filter' value='lowToHigh' onChange={(e) => handlePriceChange(e)}/>
                <label htmlFor='lowToHigh' className='p-2'>Low To High</label>
              </div>
              <div>
                <input type='radio' id='highToLow' name='price-filter' value='highToLow' onChange={(e) => handlePriceChange(e)}/>
                <label htmlFor='highToLow' className='p-2'>High To Low</label>
              </div>
            </ul>
          </div>
          <div className='flex flex-col md:flex-row gap-2 w-full md:w-3/4 p-6'>
            {filteredProducts.map((prod) => <ProductCard key={prod.id} id={prod.id} name={prod.name} price={prod.price} imageUrl={prod.imageUrl}/>)}
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
