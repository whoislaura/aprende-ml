const url = "https://leanpub.com/aprendeml";
export const book = {
  title: "Aprende Machine Learning en Español",
  author: "Juan Ignacio Bagnato",
  cover: import.meta.env.BASE_URL + "portada2.jpg",
  url,
  index: url + "#table-of-contents",
  price: "Desde 0 USD",
  samples: ["PDF", "EPUB"].map((format) => ({
    format,
    href: url + "/sample." + format.toLowerCase(),
  })),
  topics: [
    [
      "Fundamentos del Machine Learning",
      "Distingue los problemas en los que conoces la respuesta de aquellos en los que buscas patrones sin etiquetas.",
    ],
    [
      "Python y análisis de datos",
      "Prepara tu entorno de Python y explora los datos antes de elegir un modelo.",
    ],
    [
      "Predicción y clasificación",
      "Usa la regresión para estimar valores y los árboles de decisión para clasificar ejemplos. Descubre cómo detectar el sobreajuste.",
    ],
    [
      "Agrupamiento y recomendaciones",
      "Vuelve al experimento de K-means con un caso práctico en Python y descubre cómo funcionan los sistemas de recomendación.",
    ],
    [
      "Redes neuronales y Deep Learning",
      "Construye una red neuronal desde cero y explora cómo aprende a reconocer imágenes.",
    ],
    [
      "Proyectos y aplicaciones reales",
      "Pronostica ventas con series temporales y publica un servicio de predicción con Flask.",
    ],
  ],
  skills: [
    [
      "Entender las matemáticas",
      "Descubre por qué la distancia y el promedio bastan para formar grupos con K-means.",
    ],
    [
      "Construir modelos",
      "Programa una red neuronal desde cero en Python y comprueba qué aprende con datos de prueba.",
    ],
    [
      "Resolver problemas reales",
      "Convierte un historial de ventas en un pronóstico y mide qué tan cerca estás de la realidad.",
    ],
  ],
};
// Incorporar solo fichas locales que se hayan comprobado.
export const stores: Record<string, string> = {
  "Estados Unidos": "https://www.amazon.com/dp/8409258161",
  México: "https://www.amazon.com.mx/dp/8409258161",
};

