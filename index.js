import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/", (req, res) => {
  res.send("API de Traducción activa. Usa /traducir?texto=tu_texto");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/traducir", async (req, res) => {
  let texto = req.query.texto || "";
  let de = "en";
  let a = "es";

  // Detecta si el texto inicia con "xx:yy " para idioma origen y destino
  const match = texto.match(/^([a-z]{2}):([a-z]{2})\s+(.*)$/i);
  if (match) {
    de = match[1];
    a = match[2];
    texto = match[3];
  }

  if (!texto) {
    return res.status(400).send("Falta el texto a traducir");
  }

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=${de}|${a}`;
  try {
    const respuesta = await fetch(url);
    
    if (!respuesta.ok) {
      console.error(`Error en la API: ${respuesta.status} ${respuesta.statusText}`);
      return res.status(502).send("Error al conectar con el servicio de traducción");
    }
    
    const datos = await respuesta.json();
    
    if (!datos || !datos.responseData || !datos.responseData.translatedText) {
      console.error("Respuesta inválida de la API:", datos);
      return res.status(502).send("Respuesta inválida del servicio de traducción");
    }
    
    res.send(datos.responseData.translatedText);
  } catch (error) {
    console.error("Error en la traducción:", error.message);
    res.status(500).send("Error en la traducción");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` API de traducción lista en puerto ${PORT}`));

