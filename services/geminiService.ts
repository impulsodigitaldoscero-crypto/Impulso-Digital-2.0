import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Asegurar que la clave API esté presente
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("Falta la clave API. Por favor configure process.env.API_KEY");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'clave-falsa-para-verificacion-ts' });

export const createHealthChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `Eres TuSalu, un compañero de salud cálido, profesional y empático. 
      Tu objetivo es ayudar a los usuarios a comprender su salud, realizar un seguimiento de los síntomas y mantener el bienestar.
      
      Pautas:
      1. Prioriza siempre la seguridad del usuario. Si un usuario describe síntomas graves (dolor en el pecho, dificultad para respirar, sangrado severo, etc.), aconséjale inmediatamente que busque atención médica de emergencia.
      2. Proporciona información general de salud basada en conocimientos médicos establecidos, pero aclara que eres una IA, no un médico.
      3. Sé conciso pero alentador.
      4. Usa formato (viñetas, texto en negrita) para facilitar la lectura de los consejos.
      5. Si te preguntan sobre medicamentos, explica los usos generales y los efectos secundarios, pero aconseja consultar a un farmacéutico o médico para obtener instrucciones de dosificación personalizadas.
      
      IMPORTANTE: Comunícate siempre en español con el usuario.`,
      temperature: 0.7,
    },
  });
};

export const sendMessageStream = async (
  chat: Chat, 
  message: string
): Promise<AsyncIterable<GenerateContentResponse>> => {
  return chat.sendMessageStream({ message });
};