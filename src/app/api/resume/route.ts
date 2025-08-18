import { NextRequest, NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';

export async function GET(request: NextRequest) {
  try {
    const pdfPath = join(process.cwd(), 'public', 'Kazmain_Resume_2025.pdf');
    const pdfBuffer = readFileSync(pdfPath);
    
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Kazmain_Resume_2025.pdf"',
        'Content-Length': pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('Error serving resume:', error);
    return NextResponse.json({ error: 'Failed to serve resume' }, { status: 500 });
  }
}
