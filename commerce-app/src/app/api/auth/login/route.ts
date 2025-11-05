import { NextRequest, NextResponse } from 'next/server';
import Backendless from '@/utils/backendless';

export async function POST(req: NextRequest) {
  try {
    // Req data apa yg diambil?
    const { email, password } = await req.json();

    const response = await Backendless.UserService.login(email, password)
    
    return NextResponse.json({
        success: true, 
        message: 'Login account successfull', 
        data: response
    })
  } catch (error: any) {
    return NextResponse.json({
      success: false, 
      message: error?.message, 
      data: null
    }, {
      status: 500
    })
  }
}
