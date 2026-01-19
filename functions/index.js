const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { setGlobalOptions, logger } = require("firebase-functions/v2");
const { Timestamp } = require("firebase-admin/firestore");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { defineString } = require('firebase-functions/params');


const geminiKey = defineString('GEMINI_API_KEY');

setGlobalOptions({ region: "us-central1" });

exports.processIncident = onDocumentCreated("incidents/{incidentId}", async (event) => {
    const incidentId = event.params.incidentId;
    const snapshot = event.data;
    if (!snapshot) return null;
    const GEMINI_API_KEY = geminiKey.value();
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

    const data = snapshot.data();
    const updates = {};
    let needsUpdate = false;

    const urgency = (data.urgency || '').toLowerCase().trim();
    
    if (urgency === "alta") {
      updates.requires_supervisor = true;
      updates.server_timestamp = Timestamp.now();
      needsUpdate = true;
      logger.info(`✅ Regla Supervisor aplicada en ${incidentId}`);
    } else {
      updates.requires_supervisor = false;
    }

    if (data.description && data.description.trim().length > 20) {
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
            const prompt = `Actúa como técnico de mantenimiento. Genera un resumen técnico muy breve (máximo 10 palabras) de esta falla: ${data.description}`;
            
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            
            updates.ai_summary = text.trim();
            needsUpdate = true;
            logger.info(`Resumen Técnico generado: ${text}`);
            
        } catch (error) {
            logger.error("Error en Gemini:", error);
        }
    }

    if (needsUpdate) {
        return snapshot.ref.update(updates);
    }

    return null;
});