import { NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/firebase';
import { ref, set, serverTimestamp } from 'firebase/database';

const sensorDataSchema = z.object({
  temperatura: z.number(),
  humedad: z.number().min(0).max(100),
  co2: z.number().min(0),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedData = sensorDataSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json({ error: 'Datos inválidos', details: parsedData.error.flatten() }, { status: 400 });
    }

    const reading = {
      ...parsedData.data,
      timestamp: serverTimestamp(),
    };
    
    await set(ref(db, 'latest_reading'), reading);

    return NextResponse.json({ message: 'Datos recibidos correctamente' }, { status: 201 });
  } catch (error) {
    console.error('Error al procesar la solicitud:', error);
    if (error instanceof SyntaxError) {
        return NextResponse.json({ error: 'JSON malformado' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
