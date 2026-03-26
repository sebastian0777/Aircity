const AIRPORTS_BY_CITY = [
  { city: "Atlanta", state: "GA", airports: [{ code: "ATL", name: "Hartsfield-Jackson Atlanta International Airport" }] },
  { city: "Austin", state: "TX", airports: [{ code: "AUS", name: "Austin-Bergstrom International Airport" }] },
  { city: "Baltimore", state: "MD", airports: [{ code: "BWI", name: "Baltimore/Washington International Airport" }] },
  { city: "Boston", state: "MA", airports: [{ code: "BOS", name: "Boston Logan International Airport" }] },
  { city: "Charlotte", state: "NC", airports: [{ code: "CLT", name: "Charlotte Douglas International Airport" }] },
  { city: "Chicago", state: "IL", airports: [{ code: "ORD", name: "O'Hare International Airport" }, { code: "MDW", name: "Midway International Airport" }] },
  { city: "Cincinnati", state: "OH", airports: [{ code: "CVG", name: "Cincinnati/Northern Kentucky International Airport" }] },
  { city: "Cleveland", state: "OH", airports: [{ code: "CLE", name: "Cleveland Hopkins International Airport" }] },
  { city: "Columbus", state: "OH", airports: [{ code: "CMH", name: "John Glenn Columbus International Airport" }] },
  { city: "Dallas", state: "TX", airports: [{ code: "DFW", name: "Dallas/Fort Worth International Airport" }, { code: "DAL", name: "Dallas Love Field" }] },
  { city: "Denver", state: "CO", airports: [{ code: "DEN", name: "Denver International Airport" }] },
  { city: "Detroit", state: "MI", airports: [{ code: "DTW", name: "Detroit Metropolitan Wayne County Airport" }] },
  { city: "Fort Lauderdale", state: "FL", airports: [{ code: "FLL", name: "Fort Lauderdale-Hollywood International Airport" }] },
  { city: "Honolulu", state: "HI", airports: [{ code: "HNL", name: "Daniel K. Inouye International Airport" }] },
  { city: "Houston", state: "TX", airports: [{ code: "IAH", name: "George Bush Intercontinental Airport" }, { code: "HOU", name: "William P. Hobby Airport" }] },
  { city: "Indianapolis", state: "IN", airports: [{ code: "IND", name: "Indianapolis International Airport" }] },
  { city: "Jacksonville", state: "FL", airports: [{ code: "JAX", name: "Jacksonville International Airport" }] },
  { city: "Kansas City", state: "MO", airports: [{ code: "MCI", name: "Kansas City International Airport" }] },
  { city: "Las Vegas", state: "NV", airports: [{ code: "LAS", name: "Harry Reid International Airport" }] },
  { city: "Los Angeles", state: "CA", airports: [{ code: "LAX", name: "Los Angeles International Airport" }, { code: "BUR", name: "Hollywood Burbank Airport" }, { code: "LGB", name: "Long Beach Airport" }] },
  { city: "Memphis", state: "TN", airports: [{ code: "MEM", name: "Memphis International Airport" }] },
  { city: "Miami", state: "FL", airports: [{ code: "MIA", name: "Miami International Airport" }] },
  { city: "Milwaukee", state: "WI", airports: [{ code: "MKE", name: "Milwaukee Mitchell International Airport" }] },
  { city: "Minneapolis", state: "MN", airports: [{ code: "MSP", name: "Minneapolis-Saint Paul International Airport" }] },
  { city: "Nashville", state: "TN", airports: [{ code: "BNA", name: "Nashville International Airport" }] },
  { city: "New Orleans", state: "LA", airports: [{ code: "MSY", name: "Louis Armstrong New Orleans International Airport" }] },
  { city: "New York", state: "NY", airports: [{ code: "JFK", name: "John F. Kennedy International Airport" }, { code: "LGA", name: "LaGuardia Airport" }, { code: "EWR", name: "Newark Liberty International Airport" }] },
  { city: "Oakland", state: "CA", airports: [{ code: "OAK", name: "Oakland International Airport" }] },
  { city: "Oklahoma City", state: "OK", airports: [{ code: "OKC", name: "Will Rogers World Airport" }] },
  { city: "Orlando", state: "FL", airports: [{ code: "MCO", name: "Orlando International Airport" }] },
  { city: "Philadelphia", state: "PA", airports: [{ code: "PHL", name: "Philadelphia International Airport" }] },
  { city: "Phoenix", state: "AZ", airports: [{ code: "PHX", name: "Phoenix Sky Harbor International Airport" }] },
  { city: "Pittsburgh", state: "PA", airports: [{ code: "PIT", name: "Pittsburgh International Airport" }] },
  { city: "Portland", state: "OR", airports: [{ code: "PDX", name: "Portland International Airport" }] },
  { city: "Raleigh", state: "NC", airports: [{ code: "RDU", name: "Raleigh-Durham International Airport" }] },
  { city: "Richmond", state: "VA", airports: [{ code: "RIC", name: "Richmond International Airport" }] },
  { city: "Sacramento", state: "CA", airports: [{ code: "SMF", name: "Sacramento International Airport" }] },
  { city: "Salt Lake City", state: "UT", airports: [{ code: "SLC", name: "Salt Lake City International Airport" }] },
  { city: "San Antonio", state: "TX", airports: [{ code: "SAT", name: "San Antonio International Airport" }] },
  { city: "San Diego", state: "CA", airports: [{ code: "SAN", name: "San Diego International Airport" }] },
  { city: "San Francisco", state: "CA", airports: [{ code: "SFO", name: "San Francisco International Airport" }] },
  { city: "San Jose", state: "CA", airports: [{ code: "SJC", name: "Norman Y. Mineta San Jose International Airport" }] },
  { city: "Seattle", state: "WA", airports: [{ code: "SEA", name: "Seattle-Tacoma International Airport" }] },
  { city: "St Louis", state: "MO", airports: [{ code: "STL", name: "St. Louis Lambert International Airport" }] },
  { city: "Tampa", state: "FL", airports: [{ code: "TPA", name: "Tampa International Airport" }] },
  { city: "Washington", state: "DC", airports: [{ code: "DCA", name: "Ronald Reagan Washington National Airport" }, { code: "IAD", name: "Washington Dulles International Airport" }] }
];

const cityInput = document.getElementById("cityInput");
const citySuggestions = document.getElementById("citySuggestions");
const searchBtn = document.getElementById("searchBtn");
const airportResults = document.getElementById("airportResults");
const searchMeta = document.getElementById("searchMeta");
const form = document.getElementById("serviceForm");
const previewBtn = document.getElementById("previewBtn");
const copyBtn = document.getElementById("copyBtn");
const previewOutput = document.getElementById("previewOutput");
const formCity = document.getElementById("formCity");
const airportCode = document.getElementById("airportCode");
const CITY_OPTIONS = AIRPORTS_BY_CITY.map((item) => `${item.city}, ${item.state}`);
let suggestionIndex = -1;
let currentSuggestions = [];

const normalizeText = (value) =>
  value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/g, "");

function searchCity() {
  const rawValue = cityInput.value;
  const query = normalizeText(rawValue);

  airportResults.innerHTML = "";
  searchMeta.textContent = "";

  if (!query) {
    searchMeta.textContent = "Escribe una ciudad para buscar.";
    return;
  }

  const matches = AIRPORTS_BY_CITY.filter((item) => {
    const cityName = normalizeText(item.city);
    const cityAndState = normalizeText(`${item.city} ${item.state}`);
    return cityName.includes(query) || cityAndState.includes(query);
  });

  if (!matches.length) {
    searchMeta.textContent = "No encontré esa ciudad en la base local. Prueba con otra variante.";
    return;
  }

  const airportCount = matches.reduce((acc, city) => acc + city.airports.length, 0);
  searchMeta.textContent = `Encontradas ${matches.length} ciudad(es) y ${airportCount} aeropuerto(s).`;

  matches.forEach((cityData) => {
    cityData.airports.forEach((airport) => {
      const card = document.createElement("article");
      card.className = "airport-card";
      card.innerHTML = `
        <p class="airport-code">${airport.code}</p>
        <p class="airport-name">${airport.name}</p>
        <p class="airport-name">${cityData.city}, ${cityData.state}</p>
        <button class="airport-copy" type="button">Usar código</button>
      `;

      const useBtn = card.querySelector(".airport-copy");
      useBtn.addEventListener("click", async () => {
        airportCode.value = airport.code;
        if (!formCity.value) formCity.value = `${cityData.city}, ${cityData.state}`;

        try {
          await navigator.clipboard.writeText(airport.code);
          useBtn.textContent = "Copiado";
          setTimeout(() => {
            useBtn.textContent = "Usar código";
          }, 1000);
        } catch (error) {
          useBtn.textContent = "Código listo";
        }
      });

      airportResults.appendChild(card);
    });
  });
}

function getSuggestions(value) {
  const query = normalizeText(value);
  if (!query) return [];

  const starts = [];
  const contains = [];

  CITY_OPTIONS.forEach((option) => {
    const candidate = normalizeText(option);
    if (candidate.startsWith(query)) starts.push(option);
    else if (candidate.includes(query)) contains.push(option);
  });

  return [...starts, ...contains].slice(0, 8);
}

function hideSuggestions() {
  citySuggestions.classList.remove("open");
  citySuggestions.innerHTML = "";
  currentSuggestions = [];
  suggestionIndex = -1;
}

function selectSuggestion(value) {
  cityInput.value = value;
  hideSuggestions();
  searchCity();
}

function renderSuggestions(list) {
  currentSuggestions = list;
  suggestionIndex = -1;

  if (!list.length) {
    hideSuggestions();
    return;
  }

  citySuggestions.innerHTML = "";
  list.forEach((cityOption, index) => {
    const optionBtn = document.createElement("button");
    optionBtn.type = "button";
    optionBtn.className = "suggestion-item";
    optionBtn.setAttribute("role", "option");
    optionBtn.textContent = cityOption;
    optionBtn.addEventListener("click", () => selectSuggestion(cityOption));
    optionBtn.addEventListener("mouseenter", () => {
      suggestionIndex = index;
      updateSuggestionFocus();
    });
    citySuggestions.appendChild(optionBtn);
  });

  citySuggestions.classList.add("open");
}

function updateSuggestionFocus() {
  const items = citySuggestions.querySelectorAll(".suggestion-item");
  items.forEach((item, index) => {
    item.classList.toggle("active", index === suggestionIndex);
  });
}

function formatValue(value, fallback = "Pendiente") {
  if (value === undefined || value === null) return fallback;
  return String(value).trim() || fallback;
}

function buildPreview() {
  const data = new FormData(form);

  const output = [
    "SERVICIO DE TRASLADO - AIRCREW",
    "--------------------------------",
    `Aerolínea: ${formatValue(data.get("airline"))}`,
    `Cliente/Cuenta: ${formatValue(data.get("client"))}`,
    `Fecha: ${formatValue(data.get("date"))}`,
    `Hora Pickup: ${formatValue(data.get("time"))}`,
    `Ciudad: ${formatValue(data.get("city"))}`,
    `Aeropuerto (IATA): ${formatValue(data.get("airportCode"), "Falta código")}`,
    `Vuelo: ${formatValue(data.get("flight"))}`,
    `Pasajeros: ${formatValue(data.get("passengers"))}`,
    `Origen: ${formatValue(data.get("origin"))}`,
    `Destino: ${formatValue(data.get("destination"))}`,
    `Notas: ${formatValue(data.get("notes"), "Sin notas")}`
  ].join("\n");

  previewOutput.textContent = output;
  return output;
}

searchBtn.addEventListener("click", searchCity);
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" && currentSuggestions.length) {
    event.preventDefault();
    suggestionIndex = (suggestionIndex + 1) % currentSuggestions.length;
    updateSuggestionFocus();
    return;
  }

  if (event.key === "ArrowUp" && currentSuggestions.length) {
    event.preventDefault();
    suggestionIndex = (suggestionIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
    updateSuggestionFocus();
    return;
  }

  if (event.key === "Enter") {
    event.preventDefault();
    if (suggestionIndex >= 0 && currentSuggestions[suggestionIndex]) {
      selectSuggestion(currentSuggestions[suggestionIndex]);
      return;
    }
    hideSuggestions();
    searchCity();
    return;
  }

  if (event.key === "Escape") {
    hideSuggestions();
  }
});

cityInput.addEventListener("input", () => {
  const suggestions = getSuggestions(cityInput.value);
  renderSuggestions(suggestions);
});

cityInput.addEventListener("blur", () => {
  setTimeout(() => {
    hideSuggestions();
  }, 120);
});

cityInput.addEventListener("focus", () => {
  const suggestions = getSuggestions(cityInput.value);
  renderSuggestions(suggestions);
});

previewBtn.addEventListener("click", buildPreview);

copyBtn.addEventListener("click", async () => {
  const output = buildPreview();
  try {
    await navigator.clipboard.writeText(output);
    copyBtn.textContent = "Copiado";
    setTimeout(() => {
      copyBtn.textContent = "Copiar formato";
    }, 1200);
  } catch (error) {
    copyBtn.textContent = "No se pudo copiar";
  }
});

form.addEventListener("reset", () => {
  previewOutput.textContent = 'Completa el formulario y presiona "Generar vista operativa".';
  searchMeta.textContent = "";
  airportResults.innerHTML = "";
  hideSuggestions();
});
