import Image from 'next/image';
import { useRouter } from 'next/router';

type Props = {
  id: number,
  name: string;
  price: number;
  imageUrl: string;
};


export default function ProductCard({ name, price, imageUrl, id }: Props) {
const router = useRouter()

  return (
    <div className="w-72 h-96 p-6 flex flex-col justify-start items-center gap-3 font-(family-name:--font) overflow-hidden hover:scale-105 hover:cursor-pointer duration-200 ease-in-out"
      onClick={() => router.push(`/products/${id}`)}
    >
      <div className="w-48 h-48 relative">
        <Image
          src={imageUrl}
          alt={name}
          layout="fill"
          objectFit="contain"
          className="rounded-lg"
        />
      </div>
      <h2 className="text-2xl text-center">{name}</h2>
      <h3 className="text-xl">${price.toFixed(2)}</h3>
    </div>
  );
}
