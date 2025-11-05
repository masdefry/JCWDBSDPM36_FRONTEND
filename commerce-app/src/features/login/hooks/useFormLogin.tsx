import { useFormik } from 'formik';
import { loginSchema } from '@/features/login/schemas/loginSchema';
import { axiosInstance } from '@/utils/axios-instance';
import { toast } from 'react-toastify';
import useAuthStore from '@/stores/useAuthStore';
import { useRouter } from 'next/navigation';

export default function useFormLogin() {
  const { setUser } = useAuthStore();
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      try {
        // npm i react-toastify
        // POST & PUT & PATCH: req.query, req.params, req.body, req.headers
        // GET & DELETE      : req.quer, req.params, req.headers
        const response = await axiosInstance.post('/api/auth/login', {
          email: values?.email,
          password: values?.password,
        });
        toast.success(response?.data?.message);

        setUser({
          email: response?.data?.data?.email,
          name: response?.data?.data?.name,
          objectId: response?.data?.data?.objectId,
        });

        // if (isRemember) {
        //   setUser({
        //     email: response?.data?.data?.email,
        //     name: response?.data?.data?.name,
        //     objectId: response?.data?.data?.objectId,
        //   });
        // } else {
        //   setUser({
        //     email: response?.data?.data?.email,
        //     name: response?.data?.data?.name,
        //     objectId: '',
        //   });
        // }
        router.push('/');
      } catch (error: any) {
        toast.error(error?.response?.data?.message);
      }
    },
  });

  return {
    formik,
  };
}
