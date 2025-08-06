import cartStore from '../stores/cartStore'
import CartItem from '../components/cartItem'
import userStore from '../stores/userStore'
import Navbar from '../components/navbar'
import { toast } from 'react-hot-toast';
import { isTokenValid } from '../api/auth'
import { useEffect, useState } from 'react'
import { handleCheckout } from '../api/order'
import { useRouter } from 'next/router';

export default function Checkout() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);
  const [total, setTotal] = useState<number>(0);
  const { cart } = cartStore();
  const { userDetails } = userStore();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const loggedIn = await isTokenValid();
      setIsLoggedIn(loggedIn);
      setIsCheckingAuth(false);
    };
    checkAuth();
    const interval = setInterval(checkAuth, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let cartTotal = 0;
    cart.forEach((prod) => {
      cartTotal += prod.productDetails.price * prod.quantity;
    });
    setTotal(cartTotal);
  }, [cart]);

  const handleCheckoutClick = async () => {
    try {
      const { url } = await handleCheckout(userDetails.id, cart);
      if (!url) throw new Error('Stripe checkout URL not returned.');
      window.location.href = url;
    } catch (err) {
      console.error('Checkout error:', err);
      toast.error("An error occurred during checkout.");
    }
  };

  return (
    <>
      <Navbar isHidden={true} />
      <div className="flex flex-col md:flex-row mt-16 w-screen font-sans px-4">
        <div className="md:w-1/2 md:ml-20 mt-4 p-4 flex flex-col">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-10 bg-yellow-50 border border-yellow-300 rounded-2xl shadow">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty!</h2>
              <p className="text-lg text-gray-600 mb-4">
                Looks like you haven't added anything yet. Discover products you'll love!
              </p>
              <button
                onClick={() => router.push('/')}
                className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 ease-in-out"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <CartItem
                  key={item.productDetails.id}
                  id={item.productDetails.id}
                  name={item.productDetails.name}
                  imageUrl={item.productDetails.imageUrl}
                  quantity={item.quantity}
                  price={item.productDetails.price}
                />
              ))}

              <h1
                className={`p-4 text-xl rounded-2xl border-yellow-300 bg-yellow-50 border mt-4 ${
                  isCheckingAuth || isLoggedIn ? 'hidden' : ''
                }`}
              >
                Consider making an account or logging in for easier checkout and exclusive discounts
              </h1>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="md:ml-20 mt-6 text-xl font-semibold p-6 md:w-1/3 rounded-2xl bg-white shadow-lg flex flex-col items-start gap-6 border border-gray-100 max-h-1/3">
            <span className="text-gray-800 text-2xl font-bold">
              Total: <span className="text-green-600">${total.toFixed(2)}</span>
            </span>
            <button
              onClick={handleCheckoutClick}
              className="w-full text-center py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-green-500 to-green-700 shadow hover:from-white hover:to-white hover:text-green-700 hover:border hover:border-green-700 transition duration-300 ease-in-out hover:cursor-pointer"
            >
              Proceed to payment
            </button>
          </div>
        )}
      </div>
    </>
  );
}
