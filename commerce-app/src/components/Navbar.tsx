import Image from 'next/image';
import { CiSearch } from 'react-icons/ci';
import { FaRegCircleUser } from 'react-icons/fa6';
import { PiShoppingBag } from 'react-icons/pi';
import useAuthStore from '@/stores/useAuthStore';

export default function Navbar() {

  const {user} = useAuthStore();

  return (
    <div className='flex items-center justify-between px-24 py-5'>
      <Image
        src={'/Elements/3legant..png'}
        width={100}
        height={50}
        alt='Logo 3legant.'
      />
      <div className='flex items-center gap-5 text-sm'>
        <p>Home</p>
        <p>Shop</p>
        <p>Product</p>
        <p>Contact Us</p>
      </div>
      <div className='flex items-center gap-3'>
        {user?.email}
        <CiSearch className='text-3xl ' />
        <FaRegCircleUser className='text-2xl ' />
        <PiShoppingBag className='text-3xl ' />
      </div>
    </div>
  );
}
