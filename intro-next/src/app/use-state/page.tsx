/*
    UseState:
    1. Wadah untuk menyimpan data, bisa dibilang mirip variable 
    2. Ketika terjadi perubahan data, akan men-trigger component untuk di render ulang
*/
'use client';
import { useState } from 'react';

export default function Page() {
  const [data, setData] = useState<number>(0);

  const onSetData = () => {
    setData(data + 1);
  };

  return (
    <div className='px-10'>
      <h1>Use State</h1>
      <p>{data}</p>
      <button onClick={onSetData}>Set Data</button>
    </div>
  );
}
