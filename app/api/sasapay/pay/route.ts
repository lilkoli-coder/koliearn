import { NextRequest, NextResponse } from 'next/server'

async function getAccessToken() {
  const clientId = process.env.SASAPAY_CLIENT_ID
  const clientSecret = process.env.SASAPAY_CLIENT_SECRET
  const baseUrl = process.env.SASAPAY_BASE_URL

  if (!clientId || !clientSecret || !baseUrl) {
    throw new Error('Missing SasaPay environment variables')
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
    throw new Error(data?.detail || 'Failed to get access token')
  }

  return data.access_token
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phone, amount = 500, accountReference = 'KOLI Activation' } = body

    const merchantCode = process.env.SASAPAY_MERCHANT_CODE
    const callbackUrl = process.env.SASAPAY_CALLBACK_URL
    const baseUrl = process.env.SASAPAY_BASE_URL

    if (!merchantCode || !callbackUrl || !baseUrl) {
      return NextResponse.json(
        { error: 'Missing SasaPay configuration' },
        { status: 500 }
      )
    }

    const accessToken = await getAccessToken()

    const payload = {
      MerchantCode: merchantCode,
      NetworkCode: '63902',
      PhoneNumber: phone,
      TransactionDesc: 'KOLI account activation',
      AccountReference: accountReference,
      Amount: amount,
      CallBackURL: callbackUrl,
    }

    const response = await fetch(`${baseUrl}/api/v1/payments/request-payment/`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const data = await response.json()

    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error('SasaPay pay error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    )
  }
}