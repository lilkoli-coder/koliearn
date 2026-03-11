import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const clientId = process.env.SASAPAY_CLIENT_ID
    const clientSecret = process.env.SASAPAY_CLIENT_SECRET
    const baseUrl = process.env.SASAPAY_BASE_URL

    if (!clientId || !clientSecret || !baseUrl) {
      return NextResponse.json(
        { error: 'Missing SasaPay environment variables' },
        { status: 500 }
      )
    }

    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')

    const response = await fetch(`${baseUrl}/api/v1/auth/token/?grant_type=client_credentials`, {
      method: 'GET',
      headers: {
        Authorization: `Basic ${credentials}`,
      },
      cache: 'no-store',
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to get token', details: data },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('SasaPay token error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}