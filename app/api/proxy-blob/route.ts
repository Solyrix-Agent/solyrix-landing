import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const path = searchParams.get('path');

  if (!path) {
    return NextResponse.json({ error: 'Path parameter is required' }, { status: 400 });
  }

  const BLOB_STORAGE_URL = process.env.NEXT_PUBLIC_BLOB_STORAGE_URL;

  if (!BLOB_STORAGE_URL) {
    return NextResponse.json({ error: 'Blob storage URL not configured' }, { status: 500 });
  }

  try {
    const blobUrl = `${BLOB_STORAGE_URL}/${path}`;
    const response = await fetch(blobUrl);

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch from blob storage: ${response.statusText}` },
        { status: response.status }
      );
    }

    const contentType = response.headers.get('content-type') || 'application/json';
    const data = await response.text();

    return new NextResponse(data, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch from blob storage' },
      { status: 500 }
    );
  }
}
