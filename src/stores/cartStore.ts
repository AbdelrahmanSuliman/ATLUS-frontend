import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {ProductType} from '../types/product.type'


export type CartItem = {
  productDetails: ProductType
  quantity: number
}

type CartStore = {
  cart: CartItem[]
  addToCart: (product: ProductType, quantity: number) => void
  removeFromCart: (productId: number) => void
  changeQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
}

const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      addToCart: (product, quantity) => {
        const existing = get().cart.find(item => item.productDetails.id === product.id)
        if (existing) {
          set({
            cart: get().cart.map(item =>
              item.productDetails.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
        } else {
          set({ cart: [...get().cart, { productDetails: product, quantity }] })
        }
      },
      removeFromCart: (productId) => {
        const updatedCart = get().cart.filter(item => item.productDetails.id !== productId);
        set({ cart: updatedCart });
        console.log("Removing from cart, new cart:", updatedCart);
      },
      clearCart: () => set({ cart: [] }),
      changeQuantity: (productId, updatedQuantity) => {
        const product = get().cart.find((prod) => prod.productDetails.id === productId)

        if(product) {
          set({
            cart: get().cart.map((prod) => 
                prod.productDetails.id === productId ? {...prod, quantity: updatedQuantity} : prod
            )
          })
        }
      } 
    }),
    {
      name: 'cart', 
    }
  )
)

export default useCart
