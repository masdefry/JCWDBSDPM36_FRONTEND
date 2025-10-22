'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useFormik } from 'formik';
import { loginSchema } from '@/features/login/schemas/loginSchema';
import { axiosInstance } from '@/utils/axios-instance';

export default function Page() {
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      try {
        // POST & PUT & PATCH: req.query, req.params, req.body, req.headers
        // GET & DELETE      : req.quer, req.params, req.headers
        await axiosInstance.post('/api/auth/login', {
          email: values?.email,
          password: values?.password,
        });
      } catch (error) {}
    },
  });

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
          <form className='flex flex-col gap-4'>
            {/* Email */}
            <div>
              <label className='block text-sm text-gray-500 mb-1'>
                Email address
              </label>
              <input
                type='text'
                className='w-full border-b border-gray-300 focus:border-black outline-none pb-2'
                placeholder=''
                name='email'
                onChange={formik?.handleChange}
                value={formik?.values?.email}
              />
              <p className='text-xs text-red-700'>{formik?.errors?.email}</p>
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
                  name='password'
                  onChange={formik?.handleChange}
                  value={formik?.values?.password}
                />
                <p className='text-xs text-red-700'>
                  {formik?.errors?.password}
                </p>

                <button
                  type='button'
                  className='absolute right-0 top-0 text-gray-500 text-sm h-full'
                >
                  👁️
                </button>
              </div>
            </div>

            {/* Checkbox */}
            <div className='flex justify-between gap-2 mt-2'>
              <span className='flex items-center gap-1'>
                <input type='checkbox' />
                <p className='text-sm text-gray-600'>Remember me</p>
              </span>
              <span>
                <p className='font-bold text-sm'>Forgot password</p>
              </span>
            </div>

            {/* Button */}
            <button
              type='submit'
              className='bg-black text-white py-3 mt-4 font-medium border-2 border-yellow-500 hover:bg-gray-900 transition-all'
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
