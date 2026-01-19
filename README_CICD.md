# Propuesta de CI/CD y Estrategia DevOps - FieldOps

Este documento define la arquitectura de despliegue y el ciclo de vida de software propuesto para escalar **FieldOps** de un prototipo funcional a una solución empresarial robusta.

## 1. Estrategia de Ramificado (Branching Strategy)
Para el desarrollo de este MVP se utilizó un flujo simplificado sobre la rama `main` con el fin de priorizar la velocidad de entrega. Sin embargo, para un entorno colaborativo, la propuesta es implementar **GitFlow**:

* **`main`**: Contiene únicamente el código estable y productivo.
* **`develop`**: Rama de integración donde se consolidan las funcionalidades antes de pasar a producción.
* **`feature/[nombre-tarea]`**: Ramas temporales para el desarrollo de tareas específicas. Esto permite el aislamiento de errores y facilita la revisión de código vía **Pull Requests**.

## 2. Pipeline de CI/CD (GitHub Actions)
Se propone un pipeline automatizado para garantizar que cada cambio subido a la nube sea seguro y funcional.

### Fase de Integración Continua (CI)
* **Análisis Estático (Linting):** Ejecución de ESLint para asegurar que el código cumple con los estándares de la industria.
* **Testing Mínimo:**
    * **Unit Tests:** Pruebas con Jest para validar la lógica de las Cloud Functions (ej: verificar que la urgencia "Alta" dispare el flag de supervisor).
    * **Build Check:** Verificación de que el proyecto de React Native compila correctamente antes de generar el bundle.

### Fase de Despliegue Continuo (CD)
* **Backend:** Despliegue automatizado de Cloud Functions a **Google Cloud Platform (GCP)** mediante Firebase CLI al detectar cambios en la rama `main`.
* **Frontend:** Generación y publicación de builds a través de **Expo EAS** (EAS Update) para distribución inmediata a los operarios de campo.

## 3. Manejo de Ambientes y Secretos
Para cumplir con el requerimiento de seguridad y gestión de costos:

* **Variables de Entorno:** Uso de archivos `.env` (ignorados en Git) para desarrollo local.
* **GitHub Secrets:** Las llaves de acceso a Firebase y la **API Key de Gemini** se almacenan de forma encriptada en los secretos del repositorio. Jamás se exponen en el código fuente.
* **Aislamiento de Proyectos:**
    * **Ambiente de Staging:** Para pruebas de calidad con la IA y triggers de base de datos.
    * **Ambiente de Producción:** Con cuotas y límites de seguridad (Cloud Armor) para proteger la integridad de los datos reales.

* **Aislamiento de Credenciales**: Se implementó el uso de archivos `.env` (local) y `Secret Manager` (producción). Esto evita el "Hardcoding" de API Keys en el código fuente, eliminando riesgos de seguridad y consumo no autorizado de cuotas de IA.
## 4. Optimización de Costos y Latencia (IA)
* **Latencia:** El uso de Cloud Functions v2 permite que el resumen técnico de la IA se genere de forma asíncrona, sin bloquear la interfaz del usuario.
* **Costos:** Se utiliza **Gemini 2.5 Flash** Este modelo permite un procesamiento de lenguaje natural más preciso con un costo operativo menor comparado con versiones anteriores.
* **Eficiencia**: Gracias a la arquitectura de Gemini 2.5, el resumen técnico se genera con una latencia mínima, mejorando la experiencia del operario en campo.