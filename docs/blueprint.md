# **App Name**: EcoTemp 6

## Core Features:

- Visualización de Temperatura: Mostrar la temperatura (°C) del sensor en tiempo real en el frontend.
- Visualización de Humedad: Mostrar la humedad (%) del sensor en tiempo real en el frontend.
- Visualización de CO2: Mostrar el nivel de CO2 (ppm) del sensor en tiempo real en el frontend.
- Actualización en tiempo real: Actualizar automáticamente las lecturas en el frontend al recibir nuevos datos de Firebase Realtime Database.
- Recepción de datos: Escuchar peticiones HTTP POST en el endpoint /registrar para recibir datos del sensor.
- Validación y almacenamiento de datos: Validar el JSON recibido y guardar los datos en Firebase Realtime Database.

## Style Guidelines:

- Color primario: Verde suave (#A7D1AB) para reflejar la naturaleza y el medio ambiente.
- Color de fondo: Beige claro (#F5F5DC), un color similar en el espectro de color pero con una alta luminosidad para una visualización suave y no intrusiva.
- Color de acento: Un tono más oscuro de verde (#367E18) para resaltar los datos importantes y botones de acción.
- Fuente para el cuerpo y los títulos: 'PT Sans' (sans-serif) para una lectura clara y moderna.
- Iconos minimalistas que representen la temperatura, humedad y CO2.
- Diseño limpio y centrado con la última lectura destacada en la parte superior.