import Image from 'next/image';
import { BiHeart } from 'react-icons/bi';
import { FaRegStar } from 'react-icons/fa';
import Navbar from '@/components/Navbar';
export default function Home() {
  const products = [
    {
      id: 1,
      name: 'Loveseat Sofa',
      price: 199.0,
      oldPrice: 400.0,
      img: '/Elements/Image Placeholder(1).png',
    },
  ];
  return (
    <div>
      {/* SLIDER SECTION */}
      <div className='px-24'>
        <div className='relative h-[500px]'>
          <Image
            src='/Elements/Image Placeholder.png'
            alt='Slider Image'
            fill
            className='object-cover'
          />
        </div>
        <div className='py-10 grid grid-cols-2'>
          <div className='col-span-2 sm:col-span-1 '>
            <h1 className='text-5xl font-bold'>
              Simply Unique <span className='text-gray-300'>/</span> <br />{' '}
              Simply Better.
            </h1>
          </div>
          <div className='col-span-2 flex items-center sm:col-span-1 px-40'>
            <p className='text-sm'>
              <b>3legant</b>{' '}
              <span className='text-gray-700'>
                is a gift & decorations store based in HCMC, Vietnam. Est. since
                2019
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* BANNER GRID SECTION */}
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 px-24'>
        {/* Left Column (Living Room) */}
        <div className='relative row-span-2 h-[500px] sm:h-[600px]'>
          <Image
            src='/Elements/Image Placeholder(1).png'
            alt='Living Room'
            fill
            className='object-cover'
          />
          <div className='absolute bottom-6 left-6 text-black'>
            <h2 className='text-2xl font-semibold'>Living Room</h2>
            <button className='flex items-center gap-2 mt-2 text-sm font-medium'>
              Shop Now →
            </button>
          </div>
        </div>

        {/* Right Column Top (Bedroom) */}
        <div className='relative h-[290px] sm:h-[290px]'>
          <Image
            src='/Elements/Image Placeholder(2).png'
            alt='Bedroom'
            fill
            className='object-cover'
          />
          <div className='absolute bottom-6 left-6 text-black'>
            <h2 className='text-2xl font-semibold'>Bedroom</h2>
            <button className='flex items-center gap-2 mt-2 text-sm font-medium'>
              Shop Now →
            </button>
          </div>
        </div>

        {/* Right Column Bottom (Kitchen) */}
        <div className='relative h-[290px] sm:h-[290px]'>
          <Image
            src='/Elements/Image Placeholder(3).png'
            alt='Kitchen'
            fill
            className='object-cover'
          />
          <div className='absolute bottom-6 left-6 text-black'>
            <h2 className='text-2xl font-semibold'>Kitchen</h2>
            <button className='flex items-center gap-2 mt-2 text-sm font-medium'>
              Shop Now →
            </button>
          </div>
        </div>
      </div>

      {/* PRODUCTS SECTION */}
      <section className='px-8 md:px-16 lg:px-24 py-12'>
        {/* Header */}
        <div className='flex justify-between items-center mb-8'>
          <div>
            <h2 className='text-3xl font-bold'>New</h2>
            <h2 className='text-3xl font-bold'>Arrivals</h2>
          </div>
          <a
            href='#'
            className='text-sm font-semibold flex items-center gap-1'
          >
            More Products →
          </a>
        </div>

        {/* Product Grid */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6'>
          {products.map((product) => (
            <div
              key={product.id}
              className='bg-gray-200 p-4 relative hover:shadow-md transition'
            >
              {/* Badge */}
              <div className='absolute top-3 left-3'>
                <span className='bg-green-100 text-green-600 text-xs font-semibold px-2 py-1'>
                  NEW
                </span>
                <span className='bg-green-500 text-white text-xs font-semibold px-2 py-1 ml-2'>
                  - 50%
                </span>
              </div>

              {/* Wishlist Icon */}
              <button className='absolute top-3 right-3'>
                <BiHeart className='w-5 h-5 text-gray-400 hover:text-black' />
              </button>

              {/* Image */}
              <div className='relative w-full aspect-square mb-4'>
                <Image
                  src={product.img}
                  alt={product.name}
                  fill
                  className='object-contain rounded-lg'
                />
              </div>

              {/* Info */}
              <div className='space-y-1'>
                <p className='text-sm font-medium'>{product.name}</p>
                <div className='flex items-center gap-1'>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaRegStar className='text-yellow-500' />
                  ))}
                </div>
                <div className='flex items-center gap-2'>
                  <span className='font-bold'>${product.price}</span>
                  <span className='text-gray-400 line-through text-sm'>
                    ${product.oldPrice}
                  </span>
                </div>
              </div>

              {/* Button (optional for certain items) */}
              {product.name === 'Loveseat Sofa' && (
                <button className='mt-4 w-full bg-black text-white py-2 text-sm font-semibold'>
                  Add to cart
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
