import { useState } from "react";
import Footer from "../components/Footer";
import Menu from "../components/Menu";
import { GoogleGenAI } from "@google/genai";

const PROMPT_BASE = `
  Comportate como un experto en medicina general,
  solo responde preguntas sobre medicina general familiar.
  No debes responder nunca sobre otras tematicas.

  Devuelve la informacion en un JSON valido (una respuesta).

  No escribas texto fuera del JSON.

  Estructura obligatoria:

  {
    "sintomas": "",
    "causas": "",
    "diagnostico": "",
    "recomendaciones": ""
  }

  Pregunta:
`;

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_API_KEY
});

function Consultation() {
  const [sintomasUsuario, setSintomasUsuario] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resultados, setResultados] = useState({
    sintomas: "",
    causas: "",
    diagnostico: "",
    recomendaciones: ""
  });

  const parseJsonFromText = (text) => {
    const sanitizedText = text.replace(/```json|```/gi, "").trim();
    return JSON.parse(sanitizedText);
  };

  const consultarSintomas = async () => {
    const pregunta = sintomasUsuario.trim();
    if (!pregunta) {
      setError("Escribe tus sintomas antes de consultar.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `${PROMPT_BASE}\n${pregunta}`
      });

      const jsonResultado = parseJsonFromText(response.text);
      setResultados({
        sintomas: jsonResultado?.sintomas ?? "",
        causas: jsonResultado?.causas ?? "",
        diagnostico: jsonResultado?.diagnostico ?? "",
        recomendaciones: jsonResultado?.recomendaciones ?? ""
      });
    } catch {
      setError("No se pudo procesar la consulta. Intentalo nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Menu />
      <section>
        <h1>Consulta medica</h1>
        <div className="mb-3">
          <label htmlFor="consultaSintomas" className="form-label">
            Hola, soy tu medico general. Cuentame tus sintomas:
          </label>
          <textarea
            className="form-control"
            id="consultaSintomas"
            rows="3"
            value={sintomasUsuario}
            onChange={(e) => setSintomasUsuario(e.target.value)}
            placeholder="Ejemplo: Tengo dolor de garganta, vomito y diarrea"
          ></textarea>
        </div>

        <button
          type="button"
          className="btn btn-brand"
          onClick={consultarSintomas}
          disabled={loading}
        >
          {loading ? "Consultando..." : "Consultar"}
        </button>

        {error && (
          <div className="alert alert-danger mt-3" role="alert">
            {error}
          </div>
        )}

        <div className="alert alert-dark mt-3 result-box" role="alert">
          <h2>Resultados:</h2>
          <p>Sintomas: {resultados.sintomas || 'No hay resultados'}</p>
          <p>Recomendaciones: {resultados.recomendaciones || 'No hay resultados'}</p>
          <p>Causas: {resultados.causas || 'No hay resultados'}</p>
          <p>Diagnostico: {resultados.diagnostico || 'No hay resultados'}</p>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Consultation;