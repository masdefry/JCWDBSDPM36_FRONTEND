'use client';
import { axiosInstance } from '@/utils/axios-instance';
import { toast } from 'react-toastify';
import useAuthStore from '@/stores/useAuthStore';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';

export default function AuthProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { user, setUser } = useAuthStore();
  const pathName = usePathname();
  const router = useRouter();

  const onSessionLogin = async () => {
    try {
      const response = await axiosInstance.get('/api/auth/session-login', {
        headers: {
          Authorization: `Bearer ${user?.objectId}`,
        },
      });

      setUser({
        email: response?.data?.data?.email,
        name: response?.data?.data?.name,
        objectId: response?.data?.data?.objectId,
      });
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  // componentDidUpdate
  useEffect(() => {
    setTimeout(() => {
      if (user?.objectId) {
        onSessionLogin();
      } else if (!user?.objectId && pathName.includes('/products')) {
        router.push('/login');
      }

      setIsLoading(false);
    }, 2000);
  }, [user?.objectId, pathName]);

  if (isLoading) return <div>Loading Dulu...</div>;

  return <>{children}</>;
}
