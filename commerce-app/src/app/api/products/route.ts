import { NextRequest, NextResponse } from 'next/server';
import Backendless from '@/utils/backendless';

export async function GET(req: NextRequest) {
  try {
    const response = await Backendless.Data.of('Products').find();

    return NextResponse.json(
      {
        success: true,
        message: 'Get products successfull',
        data: response,
      },
      {
        status: 200,
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message,
        data: null,
      },
      {
        status: 500,
      }
    );
  }
}
