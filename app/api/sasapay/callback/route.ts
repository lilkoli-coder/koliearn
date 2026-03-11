import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()

    console.log('SasaPay callback received:', JSON.stringify(payload, null, 2))

    // Later:
    // 1. Find payment by checkout/request ID
    // 2. Verify transaction with SasaPay
    // 3. Mark payment success in payments table
    // 4. Update profiles.activated = true

    return NextResponse.json({
      success: true,
      message: 'Callback received',
    })
  } catch (error) {
    console.error('SasaPay callback error:', error)

    return NextResponse.json(
      { success: false, message: 'Invalid callback payload' },
      { status: 400 }
    )
  }
}