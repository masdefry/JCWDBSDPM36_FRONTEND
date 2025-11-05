import { Suspense } from 'react';
import Loading from '../../../components/loading';

async function getProducts() {
  const response = await fetch(`${process.env.API_BASE_URL!}/api/products`, {
    cache: 'no-store',
  });

  const data = await response.json();

  return data?.data; // [{}, {}, {}]
}

export default async function Page() {
  const products = await getProducts(); // [{}, {}, {}]

  return (
    <div>
      <h1 className='text-2xl font-bold font-underlined'>
        Server Side Rendering (SSR)
      </h1>
      <Suspense fallback={<Loading />}>
        <ul>
          {products?.map((product: any, index: number) => {
            return <li key={index}>{product?.name}</li>;
          })}
        </ul>
      </Suspense>
    </div>
  );
}
