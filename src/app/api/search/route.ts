import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const baseUrl = searchParams.get('baseUrl');
  const column = searchParams.get('column');
  const value = searchParams.get('value');

  if (!baseUrl || !column || !value) {
    return NextResponse.json({ error: 'Missing required query parameters.' }, { status: 400 });
  }

  // Ensure baseUrl is an allowed hugging face space to prevent SSRF
  if (!baseUrl.endsWith('.hf.space')) {
     return NextResponse.json({ error: 'Invalid base URL.' }, { status: 400 });
  }

  const token = "telecom_sec_a3f89d2c6e1b740fa5e93b8d1c7f426e";

  try {
    const url = `${baseUrl}/search?column=${encodeURIComponent(column)}&value=${encodeURIComponent(value)}`;

    const response = await fetch(url, {
      headers: {
        'X-API-Token': token,
      },
    });

    if (!response.ok) {
      throw new Error(`Upstream API responded with status ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
