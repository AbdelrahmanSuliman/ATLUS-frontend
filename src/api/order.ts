import axios from '@/utils/axios'
import {CartItem} from '../stores/cartStore'


export const handleCheckout = async (userId:number, cart: CartItem[]) => {
  try {
    const sanitizedCart = cart.map(item => ({
      productId: item.productDetails.id,
      quantity: item.quantity
    }));

    const res = await axios.post('/orders/checkout', {userId, cart: sanitizedCart});
    return res.data;
  } catch (err) {
    console.error('Checkout error:', err);
    throw err;
  }
};


