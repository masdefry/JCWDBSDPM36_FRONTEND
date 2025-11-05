'use client';

import { axiosInstance } from '@/utils/axios-instance';
import { useEffect, useState } from 'react';

/*
    Hooks:
    1. useEffect
    2. useState
*/

export default function Page() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const onGetProducts = async () => {
    try {
      const response = await axiosInstance.get('/api/products');

      setProducts(response?.data?.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    onGetProducts();
  }, []);

  // if(isLoading) return <h1>Loading...</h1>

  return (
    <div>
      <h1 className='text-2xl font-bold font-underlined'>
        Client Side Rendering (CSR)
      </h1>
      {isLoading ? (
        <h1>Loading...</h1>
      ) : (
        <ul>
          {products?.map((product: any, index: number) => {
            return <li key={index}>{product?.name}</li>;
          })}
        </ul>
      )}
    </div>
  );
}
