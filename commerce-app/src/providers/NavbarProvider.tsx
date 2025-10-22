'use client';
import Navbar from '@/components/Navbar';
import { usePathname } from 'next/navigation';

export default function NavbarProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathName = usePathname();
  console.log(pathName);
  return (
    <>
      {pathName === '/login' || pathName === '/register' ? <></> : <Navbar />}
      {children}
    </>
  );
}
