import Image from 'next/image';
import Link from 'next/link';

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
            Already have an account? {''}{' '}
            <Link
              href={'/login'}
              className='font-bold text-green-400'
            >
              Sign in
            </Link>
          </p>

          {/* Form */}
          <form className='flex flex-col gap-4'>
            {/* Name */}
            <div>
              <label className='block text-sm text-gray-500 mb-1'>
                Your name
              </label>
              <input
                type='text'
                className='w-full border-b border-gray-300 focus:border-black outline-none pb-2'
                placeholder=''
              />
            </div>

            {/* Email */}
            <div>
              <label className='block text-sm text-gray-500 mb-1'>
                Email address
              </label>
              <input
                type='email'
                className='w-full border-b border-gray-300 focus:border-black outline-none pb-2'
                placeholder=''
              />
            </div>

            {/* Password */}
            <div>
              <label className='block text-sm text-gray-500 mb-1'>
                Password
              </label>
              <div className='relative'>
                <input
                  type='password'
                  className='w-full border-b border-gray-300 focus:border-black outline-none pb-2 pr-8'
                  placeholder=''
                />
                <button
                  type='button'
                  className='absolute right-0 top-0 text-gray-500 text-sm h-full'
                >
                  👁️
                </button>
              </div>
            </div>

            {/* Checkbox */}
            <div className='flex items-start gap-2 mt-2'>
              <input
                type='checkbox'
                className='mt-1'
              />
              <p className='text-sm text-gray-600'>
                I agree with Privacy Policy and Terms of Use
              </p>
            </div>

            {/* Button */}
            <button
              type='submit'
              className='bg-black text-white py-3 mt-4 font-medium border-2 border-yellow-500 hover:bg-gray-900 transition-all'
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
