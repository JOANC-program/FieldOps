# FieldOps - Gestión de Incidencias en Tiempo Real
FieldOps es una solución móvil diseñada para operarios de campo que permite el reporte de incidentes técnicos y su monitoreo inmediato. El sistema utiliza una arquitectura híbrida donde la interfaz móvil se encarga de la captura de datos y el backend (Cloud Functions) gestiona las reglas de negocio críticas.
# Cómo correr el proyecto

## ⚙️ Configuración de Credenciales  y variables de entorno (Importante)

El proyecto utiliza dos entornos de variables separados por seguridad:

1.  **Frontend (Raíz):** Crea un archivo `.env` en la raíz del proyecto con las credenciales de Firebase. Estas permiten que la app se conecte a la base de datos.
2.  **Backend (Carpeta /functions):** Crea un archivo `.env` dentro de la carpeta `functions` con la variable `GEMINI_API_KEY`. Esto permite que la IA procese los resúmenes técnicos de forma segura en el servidor.
 
## 📱 Frontend
1. Clona el repositorio y sitúate en la raíz.
2. Instala las dependencias: `npm install`.
3. Inicia la app: `npx expo start`.

## ☁️ Backend (Cloud Functions)
1. Ve a la carpeta: `cd functions`.
2. Instala las dependencias: `npm install`.
3. Despliega: `firebase deploy --only functions`.

# Decisiones y Supuestos Técnicos

Arquitectura de Navegación por Tabs: Se implementó app/(tabs) para separar el flujo de creación del flujo de consulta. Por qué: Evita la sobrecarga cognitiva del operario y permite un escalamiento futuro a más funcionalidades (como perfil o ajustes) de forma limpia.

Validación de Reglas en Servidor (Nivel 2): La asignación de requires_supervisor se realiza mediante una Cloud Function. Por qué: Cumple con el principio de seguridad de "No confiar en el cliente". Si la app falla o es vulnerada, el servidor garantiza que la regla de negocio se aplique siempre.

Sincronización en Tiempo Real (onSnapshot): Se eligió una suscripción activa en lugar de peticiones HTTP manuales. Por qué: Los incidentes técnicos pueden requerir atención inmediata; ver un reporte nuevo sin necesidad de recargar la pantalla mejora la velocidad de respuesta del equipo.

Uso de Timestamps del Servidor: Tanto en el cliente (serverTimestamp) como en la función (Timestamp.now()). Por qué: Garantiza una línea de tiempo única y veraz, ignorando posibles desajustes de hora en los teléfonos de los operarios.

Componentes Tematizados y Parallax: Se utilizaron ThemedView y ParallaxScrollView. Por qué: Proporciona una estética profesional y moderna que se adapta automáticamente a los modos claro/oscuro del sistema operativo.

Esquema de Datos Extensible: Se incluyó el campo ai_summary en la interfaz del listado aunque el Nivel 3 fuera opcional. Por qué: Demuestra previsión arquitectónica, permitiendo que nuevas capacidades se integren sin necesidad de rediseñar la interfaz de usuario.

# Pendientes y Deuda Técnica

Persistencia Offline: Actualmente la app requiere conexión constante. Cómo lo haría: Habilitaría el caché persistente de Firestore para que los operarios puedan reportar fallas en zonas sin señal y estas se sincronicen al recuperar la conexión.

Manejo de Imágenes: Las fallas suelen requerir evidencia visual. Cómo lo haría: Integraría Firebase Storage para permitir la subida de fotos y guardaría las URLs de referencia en el documento de la incidencia.

Sistema de Notificaciones: No hay aviso de nuevas tareas. Cómo lo haría: Usaría Firebase Cloud Messaging (FCM) para notificar a los supervisores cuando un incidente de urgencia "Alta" es creado.

# Uso de IA como Potenciador (Aprendizaje y Estrategia)

En este proyecto, la IA fue fundamental como mentor técnico. Al ser mi primera experiencia desarrollando una aplicación móvil y utilizando funciones en la nube, la utilicé para entender la arquitectura y los fundamentos, asegurándome de que cada paso tuviera una base sólida.

Prompts e Iteración:
Prompt 1: Orientación Inicial (El que "falló" por ser muy amplio):

"¿Cómo puedo empezar a hacer una app móvil desde cero que use una base de datos?"

Resultado: La respuesta fue demasiado genérica (mencionó Swift, Kotlin, Flutter, React Native, bases de datos SQL y NoSQL). No me ayudó a tomar una decisión clara porque me dio demasiadas opciones sin contexto.

Refinamiento: Entendí que debía ser más específico sobre las herramientas que tenía permitidas o que quería aprender.

Prompt 2: Aprendizaje Específico (El que "funcionó"):

"Nunca he hecho una aplicación móvil. y me gustaria que me ayudaras a definir una ruta para empezar. sabiendo que tengo 48 horas para realizar una app. ¿Como puedo empezar?"

Resultado: Fue el prompt clave. La IA me sugirió usar Expo por su facilidad de configuración y que es la forma más sencilla de crear apps en React Native. Me ayudó a dividir el trabajo en: 1. Configuración, 2. Formulario, 3. Base de datos y 4. Lógica en la nube.

Impacto en el proyecto: Gracias a esta ruta, pude pasar de "cero conocimiento" a tener un prototipo funcional con lógica en la nube (Cloud Functions) en menos de dos días, priorizando lo que realmente pedía la evaluación.

Filosofía de Aplicación:
No utilicé la IA para generar el código final de golpe. En su lugar:

Pedía la teoría: ¿Como funciona Expo?,¿Como funciona una Cloud Functions? o ¿Cómo se conecta Firestore?

Auditaba la respuesta: Buscaba en la documentación de Expo o Firebase para confirmar.

Implementaba: Escribía el código basándome en esa comprensión.