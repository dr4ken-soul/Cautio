import { NextResponse } from 'next/server';
import { urgencyFor } from '@/lib/urgency';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { text?: string };
    const text = (body.text ?? '').slice(0, 4000);
    if (!text.trim()) {
      return NextResponse.json({ result: 'none', row: 'Matched' });
    }
    const result = urgencyFor(text);
    return NextResponse.json({
      result,
      row: result === 'present' ? 'Unclear' : 'Matched',
    });
  } catch {
    return NextResponse.json({ result: 'none', row: 'Matched' });
  }
}
