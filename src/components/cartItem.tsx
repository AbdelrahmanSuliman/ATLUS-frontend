import Image from 'next/image';
import { useEffect, useState } from 'react';
import minusImg from '../../public/Minus.svg';
import plusImg from '../../public/Plus.svg';
import deleteImg from '../../public/Trash.svg';
import useCart from '@/stores/cartStore';

type CartItemProps = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

export default function CartItem({ id, name, price, imageUrl, quantity }: CartItemProps) {
  const [prodQuantity, setProdQuantity] = useState(quantity);
  const { changeQuantity, removeFromCart } = useCart();

  useEffect(() => {
    changeQuantity(id, prodQuantity);
  }, [id, prodQuantity]);

  return (
    <div className="flex w-full bg-white rounded-xl shadow-md p-4 mb-4 gap-4">
      <Image
        src={imageUrl}
        alt={name}
        width={100}
        height={100}
        className="rounded-md object-cover"
      />

      <div className="flex flex-col justify-between flex-1">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">{name}</h1>
          <p className="text-gray-500 text-base">${price.toFixed(2)} each</p>
        </div>

        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center border border-gray-300 rounded px-2 py-1 gap-3">
            <Image
              src={minusImg}
              alt="decrease"
              width={20}
              height={20}
              className={`${
                prodQuantity === 1 ? 'opacity-30' : 'hover:cursor-pointer'
              }`}
              onClick={() => {
                if (prodQuantity > 1) setProdQuantity(prodQuantity - 1);
              }}
            />
            <span className="text-lg">{prodQuantity}</span>
            <Image
              src={plusImg}
              alt="increase"
              width={20}
              height={20}
              className="hover:cursor-pointer"
              onClick={() => setProdQuantity(prodQuantity + 1)}
            />
          </div>

          <span className="text-md text-gray-700 font-medium">
            Subtotal: ${(price * prodQuantity).toFixed(2)}
          </span>
        </div>
      </div>

      <Image
        src={deleteImg}
        alt="remove"
        width={20}
        height={20}
        className="mt-1 hover:cursor-pointer opacity-80 hover:opacity-100"
        onClick={() => removeFromCart(id)}
      />
    </div>
  );
}
