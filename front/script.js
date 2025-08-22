const button = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");
const result = document.getElementById("weatherResult");

button.addEventListener("click", () => {
  const city = input.value.trim();
  if (!city) {
    result.textContent = "Entrez un nom de ville.";
    return;
  }

  axios.get("http://localhost:4000/metio")
    .then(response => {
      // Chercher la ville dans le tableau
      const data = response.data.find(item => item.name.toLowerCase() === city.toLowerCase());

      if (!data) {
        result.textContent = "Ville introuvable.";
        return;
      }

      result.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 Température : ${data.main.temp} °C</p>
        <p>☁ Météo : ${data.weather[0].description}</p>
      `;
    })
    .catch(() => {
      result.textContent = "Erreur lors de la récupération des données.";
    });
});
