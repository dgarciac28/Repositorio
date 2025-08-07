# EcoTemp 6 - Panel de Monitoreo Ambiental

Este es un proyecto de Next.js que funciona como un panel de monitoreo en tiempo real para datos ambientales recopilados desde un dispositivo IoT. Muestra lecturas de temperatura, humedad y CO₂.

## Características

-   **Visualización en tiempo real:** Los datos de los sensores se actualizan automáticamente en la interfaz de usuario sin necesidad de recargar la página, utilizando Firebase Realtime Database.
-   **Endpoint de API:** Incluye un endpoint en `/api/registrar` para que los dispositivos IoT envíen nuevas lecturas de sensores.
-   **Interfaz Moderna:** Construido con Next.js, React, y ShadCN para una interfaz de usuario limpia y responsiva.

## Cómo empezar

### Prerrequisitos

-   Node.js
-   Un proyecto de Firebase con Realtime Database habilitado.

### Configuración

1.  **Clona el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd <NOMBRE_DEL_DIRECTORIO>
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Configura las variables de entorno:**
    Crea un archivo `.env.local` en la raíz del proyecto y añade la configuración de tu proyecto de Firebase. Puedes encontrar estos valores en la consola de Firebase, en la configuración de tu proyecto.
    ```
    NEXT_PUBLIC_FIREBASE_API_KEY="TU_API_KEY"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="TU_AUTH_DOMAIN"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="TU_PROJECT_ID"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="TU_STORAGE_BUCKET"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="TU_MESSAGING_SENDER_ID"
    NEXT_PUBLIC_FIREBASE_APP_ID="TU_APP_ID"
    ```

4.  **Ejecuta la aplicación:**
    ```bash
    npm run dev
    ```
    Abre [http://localhost:9002](http://localhost:9002) en tu navegador para ver la aplicación.

## Endpoint de la API

Para enviar datos desde tu dispositivo IoT, realiza una solicitud POST a la ruta `/api/registrar` con un cuerpo JSON como el siguiente:

```json
{
  "temperatura": 25.5,
  "humedad": 60.2,
  "co2": 450
}
```