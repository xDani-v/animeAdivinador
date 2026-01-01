document.addEventListener('DOMContentLoaded', function () {
  const nameInput = document.getElementById('name');
  const lastnameInput = document.getElementById('lastname');
  const predictBtn = document.getElementById('predictBtn');
  const errorMessage = document.getElementById('errorMessage');
  const resultSection = document.getElementById('resultSection');
  const resultTitle = document.getElementById('resultTitle');
  const userName = document.getElementById('userName');
  const predictionImage = document.getElementById('predictionImage');

  // Array de imágenes según rangos
  const imageRanges = [
    {
      min: 0,
      max: 19,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      min: 20,
      max: 39,
      image: "https://preview.redd.it/to-all-the-art-i-made-in-class-v0-fealkqwkka5e1.jpg?width=640&crop=smart&auto=webp&s=777f37d4966715885ca922d0c0c748eee7f2b70c"
    },
    {
      min: 40,
      max: 59,
      image: "https://preview.redd.it/why-do-people-love-biscuit-oliva-or-what-do-you-like-about-v0-uw59yaeyp77a1.jpg?width=640&crop=smart&auto=webp&s=3cda08118b0264bd85c9e005b198b262a177131b"
    },
    {
      min: 60,
      max: 79,
      image: "https://i.pinimg.com/474x/ec/93/62/ec9362d9d5387c9e3bf68f3fa0fb43a7.jpg"
    },
    {
      min: 80,
      max: 100,
      image: "https://cdn.anisearch.es/images/character/cover/65/65946_400.webp"
    }
  ];

  // Función para procesar el texto: tomar primera palabra y convertir a minúsculas
  function processText(text) {
    // Quitar espacios al inicio y final, tomar solo la primera palabra
    const firstWord = text.trim().split(/\s+/)[0] || '';
    // Convertir a minúsculas y devolver
    return firstWord.toLowerCase();
  }

  // Función para calcular el valor del nombre
  function calculateNameValue(name) {
    let value = 0;
    for (let i = 0; i < name.length; i++) {
      value += name.charCodeAt(i);
    }
    return value % 101; // Devuelve un valor entre 0 y 100
  }

  // Función para validar el nombre
  function validateName(name) {
    // Solo letras (incluyendo acentos) y sin números
    return /^[A-Za-zÁÉÍÓÚáéíóúñÑ]+$/.test(name) && name.length > 0;
  }

  // Función para obtener la imagen según el rango
  function getImageForValue(value) {
    for (const range of imageRanges) {
      if (value >= range.min && value <= range.max) {
        return range.image;
      }
    }
    return imageRanges[2].image; // Imagen por defecto
  }

  // Función para capitalizar primera letra (solo para mostrar)
  function capitalizeFirstLetter(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  // Función principal para hacer la predicción
  function makePrediction() {
    // Obtener y procesar los valores
    const rawName = nameInput.value;
    const rawLastname = lastnameInput.value;

    const processedName = processText(rawName);
    const processedLastname = processText(rawLastname);

    // Validar inputs
    if (!validateName(processedName) || !validateName(processedLastname)) {
      errorMessage.style.display = 'block';
      resultSection.style.display = 'none';
      return;
    }

    errorMessage.style.display = 'none';

    // Mostrar el nombre del usuario (con primera letra mayúscula solo para visualización)
    const displayName = capitalizeFirstLetter(processedName);
    const displayLastname = capitalizeFirstLetter(processedLastname);
    const fullName = `${displayName} ${displayLastname}`;
    userName.textContent = fullName;

    // Calcular valor del nombre completo (usando los valores en minúsculas)
    const nameValue = calculateNameValue(processedName);
    const lastnameValue = calculateNameValue(processedLastname);
    const totalValue = (nameValue + lastnameValue) % 101;

    // Obtener imagen según el valor
    const imageUrl = getImageForValue(totalValue);
    predictionImage.src = imageUrl;
    predictionImage.alt = `Predicción para ${fullName}`;

    // Mostrar resultados
    resultSection.style.display = 'block';
  }

  // Event listeners
  predictBtn.addEventListener('click', makePrediction);

  // Permitir presionar Enter para enviar
  nameInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') makePrediction();
  });

  lastnameInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') makePrediction();
  });

  // Limpiar error cuando el usuario empiece a escribir
  nameInput.addEventListener('input', function () {
    errorMessage.style.display = 'none';
  });

  lastnameInput.addEventListener('input', function () {
    errorMessage.style.display = 'none';
  });
});
