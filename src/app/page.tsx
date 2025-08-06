"use client";

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { ref, onValue } from 'firebase/database';
import { MetricCard } from '@/components/MetricCard';
import { Thermometer, Droplets, Leaf } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface SensorData {
  temperatura: number;
  humedad: number;
  co2: number;
  timestamp: number;
}

export default function Home() {
  const [data, setData] = useState<SensorData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  useEffect(() => {
    const query = ref(db, 'latest_reading');
    const unsubscribe = onValue(query, (snapshot) => {
      if (snapshot.exists()) {
        const sensorData = snapshot.val();
        setData(sensorData);
        if (sensorData.timestamp) {
            setLastUpdated(sensorData.timestamp);
        }
      } else {
        setData(null);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase read failed: " + error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const renderLastUpdated = () => {
    if (!lastUpdated) return 'Nunca';
    try {
        const date = new Date(lastUpdated);
        if (Date.now() - date.getTime() < 1000 * 60 * 60 * 24) {
            return formatDistanceToNow(date, { addSuffix: true, locale: es });
        }
        return format(date, "PPP p", { locale: es });
    } catch(e) {
        return 'Fecha inválida';
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-background text-foreground">
      <div className="w-full max-w-4xl space-y-8">
        <header className="text-center">
          <h1 className="text-5xl font-bold font-headline text-accent">EcoTemp 6</h1>
          <p className="mt-2 text-lg text-muted-foreground">Panel de Monitoreo Ambiental IoT</p>
        </header>

        <div className="text-center text-sm text-muted-foreground">
          <div>Última actualización: {loading ? <Skeleton className="h-4 w-32 inline-block" /> : <span>{renderLastUpdated()}</span>}</div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-36 rounded-lg" />
            <Skeleton className="h-36 rounded-lg" />
            <Skeleton className="h-36 rounded-lg" />
          </div>
        ) : data ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in-50 duration-500">
            <MetricCard
              title="Temperatura"
              value={data.temperatura.toFixed(1)}
              unit="°C"
              icon={<Thermometer className="h-6 w-6" />}
              className="bg-card"
            />
            <MetricCard
              title="Humedad"
              value={data.humedad.toFixed(1)}
              unit="%"
              icon={<Droplets className="h-6 w-6" />}
              className="bg-card"
            />
            <MetricCard
              title="CO₂"
              value={data.co2}
              unit="ppm"
              icon={<Leaf className="h-6 w-6" />}
              className="bg-card"
            />
          </div>
        ) : (
          <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold">Esperando datos del sensor...</h2>
            <p className="mt-2 text-muted-foreground">
              Asegúrate de que tu dispositivo IoT esté encendido y enviando datos al endpoint <code className="bg-muted px-2 py-1 rounded-md font-mono">/api/registrar</code>.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
