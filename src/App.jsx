import { GoogleGenAI } from "@google/genai";
import { useEffect } from "react";
import Home from "./pages/Home";
import RoutesPublic from "./routers/RoutesPublic";


const MI_PROMPT = `
  Comportate como un experto en medicina general,
  solo responde preguntas sobre medicina general familiar.
  No debes responder nunca sobre otras temáticas.
  
  Devuelve la información en un JSON válido.

  No escribas texto fuera del JSON.

  Estructura obligatoria:

  {
    "sintomas": "",
    "causas": "",
    "diagnostico": "",
    "recomendaciones": ""
  }

  Pregunta:
  Tengo dolor de garganta, vomito y diarrea
`

// "define en palabras cortas, que es la ingenieria de software"


const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_API_KEY
});

function App() {

  useEffect( () => {
   // consultarSintomas(MI_PROMPT)
  }, [])

  const consultarSintomas = async (prompt) => {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    console.log(response.text);
  }


  return (
    <main className="container">
     <RoutesPublic /> 
    </main>
  )
}

export default App
