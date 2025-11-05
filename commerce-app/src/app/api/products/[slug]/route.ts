import { NextRequest, NextResponse } from 'next/server';
import Backendless from '@/utils/backendless';

interface Params {
  params: {
    slug: string;
  };
}

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const { slug } = await params;

    const query = Backendless.DataQueryBuilder.create();
    query.setWhereClause(`slug='${slug}'`); // slug=Heim-Studio-HISA-Sofa-1-Dudukan-Kain-Abu-abu-Tua

    const findProductByQuery = await Backendless.Data.of('Products').findFirst(
      query
    );

    if(!findProductByQuery) return NextResponse.json(
      {
        success: false,
        message: `Get detail product with slug ${slug} not found`,
        data: null,
      },
      {
        status: 404,
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: `Get detail product with slug ${slug} successfull`,
        data: findProductByQuery,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.log(error);
  }
}
