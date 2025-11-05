'use client';
import Image from 'next/image';
import Link from 'next/link';
import FormLogin from '@/features/login/components/FormLogin';

export default function Page() {
  return (
    <div className='grid grid-cols-2 min-h-screen'>
      <div className='relative col-span-2 sm:col-span-1'>
        <Image
          src='/Elements/Left.png'
          alt='Left Banner Image'
          fill
          className='object-cover'
        />
      </div>
      <div className='flex flex-col justify-center items-center col-span-2 sm:col-span-1 px-6 sm:px-12'>
        <div className='w-full max-w-md'>
          {/* Title */}
          <h1 className='text-4xl font-semibold mb-2'>Sign in</h1>
          <p className='text-gray-600 mb-8'>
            Dont have an account yet?{' '}
            <Link
              href={'/register'}
              className='font-bold text-green-400'
            >
              Sign up
            </Link>
          </p>

          {/* Form */}
          <FormLogin />
        </div>
      </div>
    </div>
  );
}
