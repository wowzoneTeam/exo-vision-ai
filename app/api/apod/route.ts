import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiKey = process.env.NASA_API_KEY || 'DEMO_KEY';
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch APOD');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        url: 'https://images.pexels.com/photos/355906/pexels-photo-355906.jpeg',
        title: 'Demo Space Image',
        explanation: 'NASA APOD unavailable. Using fallback image.'
      },
      { status: 200 }
    );
  }
}
