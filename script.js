document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city === "") return alert("Por favor, ingresa una ciudad.");

  getWeather(city);
});

async function getWeather(city) {
  try {
    const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
    const response = await fetch(url);
    const data = await response.json();

    const current = data.current_condition[0];
    const temperature = current.temp_C;
    const description = current.weatherDesc[0].value;

    document.getElementById("cityName").textContent = city;
    document.getElementById("temperature").textContent = `Temperatura: ${temperature} °C`;
    document.getElementById("description").textContent = `Cielo: ${description}`;
    document.getElementById("weatherResult").style.display = "block";
  } catch (error) {
    console.error(error);
    alert("No se pudo obtener el clima. Intenta de nuevo.");
  }
}
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city === "") return alert("Por favor, ingresa una ciudad.");

  getWeather(city);
});

async function getWeather(city) {
  try {
    const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
    const response = await fetch(url);
    const data = await response.json();

    const current = data.current_condition[0];
    const temperature = current.temp_C;
    const descriptionEn = current.weatherDesc[0].value;

    // Diccionario simple inglés → español
    const traducciones = {
      "Sunny": "Soleado",
      "Clear": "Despejado",
      "Partly cloudy": "Parcialmente nublado",
      "Cloudy": "Nublado",
      "Overcast": "Cubierto",
      "Mist": "Neblina",
      "Fog": "Niebla",
      "Light rain": "Lluvia ligera",
      "Moderate rain": "Lluvia moderada",
      "Heavy rain": "Lluvia fuerte",
      "Patchy rain possible": "Posibles lluvias dispersas",
      "Light snow": "Nieve ligera",
      "Heavy snow": "Nieve fuerte",
      "Thunderstorm": "Tormenta eléctrica",
    };

    const descriptionEs = traducciones[descriptionEn] || descriptionEn;

    document.getElementById("cityName").textContent = city;
    document.getElementById("temperature").textContent = `Temperatura: ${temperature} °C`;
    document.getElementById("description").textContent = `Cielo: ${descriptionEs}`;
    document.getElementById("weatherResult").style.display = "block";
  } catch (error) {
    console.error(error);
    alert("No se pudo obtener el clima. Intenta de nuevo.");
  }
}
