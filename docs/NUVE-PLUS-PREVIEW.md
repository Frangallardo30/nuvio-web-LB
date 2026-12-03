# Prueba de Nuve+ en Cloudflare Pages

Para probar la rama `experimental/nuve-plus`, conectá el repositorio a un proyecto de Cloudflare Pages mediante la integración con GitHub. Si ya está conectado, habilitá la rama en los despliegues de vista previa. En el proyecto de Pages usá estos valores.

| Ajuste | Valor |
| --- | --- |
| Rama de producción | `main` |
| Rama de vista previa | `experimental/nuve-plus` |
| Directorio raíz | Raíz del repositorio |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |
| Variable `NODE_VERSION` | `22` |

Pages sirve la aplicación desde `/`. Dejá `VITE_BASE_PATH` sin definir en la vista previa. La compilación de esta rama en Pages toma la URL oficial y la clave pública anon de la configuración publicada en `nuviofranga.netlify.app`. Podés configurar los dos valores de forma explícita en Pages con `NUVIO_SUPABASE_URL` y `NUVIO_SUPABASE_ANON_KEY` para compilar sin esa dependencia. La clave siempre se incorpora al cliente y debe ser pública. En la pantalla de inicio de sesión, **Self-hosted backend** permite elegir otro backend.

## Comparar redes

1. Abrí la misma URL de vista previa en la red laboral y, como referencia, en otra red. Usá el mismo navegador, la misma configuración de Nuve+ y el mismo título o episodio en ambas.
2. En **Configuración → Pantallas de detalles**, activá **Details loading debug mode**. Abrí el título, elegí **Fuentes** y esperá a que termine el diagnóstico de **Sources**.
3. Usá **Copy timings** o copiá el estado de Nuve+. El informe incluye el nombre del título, los nombres de los addons y el resultado de la consulta. Omití cualquier otro dato de cuenta antes de compartirlo.

| Resultado de Nuve+ | Qué indica |
| --- | --- |
| `Skipped: manifest unavailable` | El addon quedó sin manifiesto y la app no llegó a consultar sus fuentes. |
| `HTTP …` | El navegador pudo leer el código HTTP que devolvió la consulta. |
| `Browser could not read the response` | Hace falta revisar el error de la consola del navegador para distinguir una restricción de red de un problema de CORS. Compartí el código del error omitiendo la URL completa y sus parámetros. |
| `Streams returned: 0` | El addon respondió con una lista vacía para ese título. |
| `Streams returned: 1` o más | La consulta de fuentes funcionó. Si falla al elegir una, el siguiente paso es verificar la reproducción. |

La vista previa aloja la aplicación. Las consultas de Nuve+ se siguen haciendo desde el navegador que abre la página.
