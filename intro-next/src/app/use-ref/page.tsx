'use client';
import { useRef, useState } from 'react';

export default function Page() {
  const inputProduct = useRef<HTMLInputElement>(null);
  //   const [inputPrice, setInputPrice] = useState<string>('');
  const inputPrice = useRef<HTMLInputElement>(null);
  const [products, setProducts] = useState<any[]>([]); // [{name, price}, {name, price}, {name, price}]

  const onSubmitProduct = () => {
    const productName = inputProduct?.current?.value;
    const productPrice = inputPrice?.current?.value;

    // const currentProducts = [...products]; // copy by value
    // currentProducts.push({ name: productName, price: productPrice });

    setProducts([...products, { name: productName, price: productPrice }]);
  };

  return (
    <div>
      <h1>Use Ref</h1>
      <input
        placeholder='Type your product'
        ref={inputProduct}
      />
      <input
        placeholder='Type your price'
        ref={inputPrice}
      />
      {/* <input
        placeholder='Type your product price'
        onChange={(event) => setInputPrice(event?.currentTarget?.value)}
      /> */}
      <button onClick={onSubmitProduct}>Submit</button>
      <div className='overflow-x-auto'>
        <table className='table'>
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {products?.map((item, index) => {
              return (
                <tr key={index}>
                  <th>{index + 1}</th>
                  <td>{item?.name}</td>
                  <td>{item?.price}</td>
                  <td>
                    <button>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
