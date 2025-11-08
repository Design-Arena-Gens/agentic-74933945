import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';
import { processMessage } from '@/lib/messageHandler';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const body = Object.fromEntries(formData);

    // Validate Twilio signature for security
    const twilioSignature = request.headers.get('x-twilio-signature') || '';
    const url = request.url;

    const authToken = process.env.TWILIO_AUTH_TOKEN || '';
    const isValid = twilio.validateRequest(
      authToken,
      twilioSignature,
      url,
      body as any
    );

    if (!isValid && process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
    }

    const incomingMessage = body.Body as string;
    const from = body.From as string;

    console.log(`Received message from ${from}: ${incomingMessage}`);

    // Process the message
    const responseMessage = await processMessage(incomingMessage);

    // Create TwiML response
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(responseMessage);

    return new NextResponse(twiml.toString(), {
      headers: {
        'Content-Type': 'text/xml',
      },
    });
  } catch (error) {
    console.error('Error processing webhook:', error);

    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message('Sorry, there was an error processing your request. Please try again later.');

    return new NextResponse(twiml.toString(), {
      status: 500,
      headers: {
        'Content-Type': 'text/xml',
      },
    });
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'WhatsApp webhook endpoint is running'
  });
}
