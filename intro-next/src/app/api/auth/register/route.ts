import { NextRequest, NextResponse } from 'next/server';
import Backendless from '@/utils/backendless';

export async function POST(req: NextRequest) {
  /*
        Parameter `req`:
        1. Digunakan untuk meng-handle request data dari client/frontend app
        2. Method-method req yg sering digunakan:
            - req.json()  -> Digunakan untuk mengambil data dari body
            - req.headers -> Digunakan untuk mengambil data dari headers
            - req.params  -> Digunakan untuk mengambil data dari url params
            - req.query   -> Digunakan untuk mengambil data dari url query
    */

  try {
    const { name, email, password } = await req.json();

    await Backendless.UserService.register({ name, email, password });

    return NextResponse.json(
      {
        success: true,
        message: 'Register account successfull',
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message,
      },
      {
        status: 500,
      }
    );
  }
}
