// DOM selections
const loadBtn = document.getElementById("load-date-btn");
const todayBtn = document.getElementById("today-apod-btn");
const apodImage = document.getElementById("apod-image");
const apodSubTitle = document.getElementById("apod-date");
const apodTitle = document.getElementById("apod-title");
const dataInput = document.getElementById("apod-date-input");
const selectedDateDisplay = document.getElementById("selected-date-display");
const apodDate = document.getElementById("apod-date-detail");
const apodExplanation = document.getElementById("apod-explanation");
const apodCopyright = document.getElementById("apod-copyright");
const dateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const apodLoader = document.getElementById("apod-loading");
const fullResolutionButton = document.getElementById("full-resolution");

const featuredLaunch = document.getElementById("featured-launch");
const launchesGrid = document.getElementById("launches-grid");

const planetsGrid = document.getElementById("planets-grid");
const planetDetailImage = document.getElementById("planet-detail-image");
const planetDetailName = document.getElementById("planet-detail-name");
const planetDetailDescription = document.getElementById(
  "planet-detail-description",
);
const planetDistance = document.getElementById("planet-distance");
const planetRadius = document.getElementById("planet-radius");
const planetMass = document.getElementById("planet-mass");
const planetDensity = document.getElementById("planet-density");
const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
const planetRotation = document.getElementById("planet-rotation");
const planetMoons = document.getElementById("planet-moons");
const planetGravity = document.getElementById("planet-gravity");
const planetDiscoverer = document.getElementById("planet-discoverer");
const planetDiscoveryDate = document.getElementById("planet-discovery-date");
const planetBodyType = document.getElementById("planet-body-type");
const planetVolume = document.getElementById("planet-volume");
const planetFactMass = document.getElementById("planet-fact-mass");
const planetFactGravity = document.getElementById("planet-fact-gravity");
const planetFactDensity = document.getElementById("planet-fact-density");
const planetFactTilt = document.getElementById("planet-fact-tilt");
const planetPerihelion = document.getElementById("planet-perihelion");
const planetAphelion = document.getElementById("planet-aphelion");
const planetEccentricity = document.getElementById("planet-eccentricity");
const planetInclination = document.getElementById("planet-inclination");
const planetAxialTilt = document.getElementById("planet-axial-tilt");
const planetTemp = document.getElementById("planet-temp");
const planetEscape = document.getElementById("planet-escape");
const planetComparisonTbody = document.getElementById(
  "planet-comparison-tbody",
);

const navLinks = document.querySelectorAll(".nav-link");
const appSections = document.querySelectorAll(".app-section");

// Site variables
const nasaBaseURL = "https://api.nasa.gov/";
const apiKey = "5keUF7K001eViK843fCV64LF96KAw6o3KXqwptsy";
const launchesBaseURL = "https://lldev.thespacedevs.com/2.3.0/";
const planetsBaseURL = "https://solar-system-opendata-proxy.vercel.app/";

let currentHdUrl = "";
let launchesList = [];
let planetsList = [];

// Functions

//NASA APOD
const toggleLoader = function (isOpen) {
  if (isOpen) {
    apodLoader.classList.replace("hidden", "visible");
  } else {
    apodLoader.classList.replace("visible", "hidden");
  }
};

const getAPOD = async function (date) {
  try {
    toggleLoader(true);

    let url = `${nasaBaseURL}planetary/apod?api_key=${apiKey}`;

    if (date) {
      url += `&date=${date}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const apodData = await response.json();

    displayAPOD(apodData);
  } catch (error) {
    console.log(error);
  } finally {
    toggleLoader(false);
  }
};

const displayAPOD = function (apodData) {
  if (apodData.media_type == "image") {
    apodImage.src = apodData.url;
  }

  apodTitle.textContent = apodData.title;

  apodSubTitle.textContent = "Astronomy Picture of the Day - " + apodData.date;

  dataInput.value = apodData.date;

  selectedDateDisplay.textContent = apodData.date;

  apodDate.textContent = apodData.date;

  apodExplanation.textContent = apodData.explanation;

  if (apodData.copyright) {
    apodCopyright.textContent = apodData.copyright;
  } else {
    apodCopyright.textContent = "NASA";
  }

  dateInfo.textContent = apodData.date;

  apodMediaType.textContent = apodData.media_type;

  currentHdUrl = apodData.hdurl;
};

//Launches
const getLaunches = async function () {
  try {
    const response = await fetch(
      `${launchesBaseURL}launches/upcoming/?limit=10`,
    );

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const launchesData = await response.json();

    launchesList = launchesData.results;

    displayFeaturedLaunch(launchesList[0]);

    displayLaunches(launchesList);
  } catch (error) {
    console.log(error);
  }
};

const getLaunchDate = function (net) {
  let launchDate = new Date(net);

  return launchDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

const getLaunchTime = function (net) {
  let launchDate = new Date(net);

  return (
    launchDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }) + " UTC"
  );
};

const getDaysUntilLaunch = function (net) {
  let launchDate = new Date(net);

  let today = new Date();

  let difference = launchDate - today;

  let days = Math.ceil(difference / (1000 * 60 * 60 * 24));

  if (days < 0) {
    days = 0;
  }

  return days;
};

const displayFeaturedLaunch = function (launch) {
  let description = "No mission description available.";

  if (launch.mission) {
    if (launch.mission.description) {
      description = launch.mission.description;
    }
  }

  let provider = "Unknown Provider";

  if (launch.launch_service_provider) {
    provider = launch.launch_service_provider.name;
  }

  let rocket = "Unknown Rocket";

  if (launch.rocket) {
    if (launch.rocket.configuration) {
      rocket = launch.rocket.configuration.name;
    }
  }

  let location = "Unknown Location";

  if (launch.pad) {
    if (launch.pad.location) {
      location = launch.pad.location.name;
    }
  }

  let country = "Unknown";

  if (launch.pad) {
    if (launch.pad.country) {
      country = launch.pad.country.name;
    }
  }

  let featuredImage = `
  <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
`;

  if (launch.image) {
    if (launch.image.image_url) {
      featuredImage = `
      <img
        src="${launch.image.image_url}"
        alt="${launch.name}"
        class="w-full h-full object-cover"
      />
    `;
    }
  }

  featuredLaunch.innerHTML = `
    <div
      class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
    >

      <div
        class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
      ></div>

      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">

        <div class="flex flex-col justify-between">

          <div>

            <div class="flex items-center gap-3 mb-4">

              <span
                class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
              >
                <i class="fas fa-star"></i>
                Featured Launch
              </span>

              <span
                class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
              >
                ${launch.status.abbrev}
              </span>

            </div>


            <h3 class="text-3xl font-bold mb-3 leading-tight">
              ${launch.name}
            </h3>


            <div
              class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
            >

              <div class="flex items-center gap-2">
                <i class="fas fa-building"></i>
                <span>${provider}</span>
              </div>

              <div class="flex items-center gap-2">
                <i class="fas fa-rocket"></i>
                <span>${rocket}</span>
              </div>

            </div>


            <div
              class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
            >

              <i class="fas fa-clock text-2xl text-blue-400"></i>

              <div>
                <p class="text-2xl font-bold text-blue-400">
                  ${getDaysUntilLaunch(launch.net)}
                </p>

                <p class="text-xs text-slate-400">
                  Days Until Launch
                </p>
              </div>

            </div>


            <div class="grid xl:grid-cols-2 gap-4 mb-6">

              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1">
                  <i class="fas fa-calendar"></i>
                  Launch Date
                </p>

                <p class="font-semibold">
                  ${getLaunchDate(launch.net)}
                </p>
              </div>


              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1">
                  <i class="fas fa-clock"></i>
                  Launch Time
                </p>

                <p class="font-semibold">
                  ${getLaunchTime(launch.net)}
                </p>
              </div>


              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1">
                  <i class="fas fa-map-marker-alt"></i>
                  Location
                </p>

                <p class="font-semibold text-sm">
                  ${location}
                </p>
              </div>


              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1">
                  <i class="fas fa-globe"></i>
                  Country
                </p>

                <p class="font-semibold">
                  ${country}
                </p>
              </div>

            </div>


            <p class="text-slate-300 leading-relaxed mb-6">
              ${description}
            </p>

          </div>


          <div class="flex flex-col md:flex-row gap-3">

            <button
              class="flex-1 px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold"
            >
              <i class="fas fa-info-circle"></i>
              View Full Details
            </button>

          </div>

        </div>


        <div class="relative">

          <div
            class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center"
          >

            ${featuredImage}
          </div>

        </div>

      </div>

    </div>
  `;
};

const displayLaunches = function (launches) {
  let cartona = "";

  for (let i = 0; i < launches.length; i++) {
    let launch = launches[i];

    let provider = "Unknown Provider";

    if (launch.launch_service_provider) {
      provider = launch.launch_service_provider.name;
    }

    let rocket = "Unknown Rocket";

    if (launch.rocket) {
      if (launch.rocket.configuration) {
        rocket = launch.rocket.configuration.name;
      }
    }

    let location = "Unknown Location";

    if (launch.pad) {
      if (launch.pad.location) {
        location = launch.pad.location.name;
      }
    }

    let imagePart = `
      <i class="fas fa-rocket text-5xl text-slate-700"></i>
    `;

    if (launch.image) {
      if (launch.image.image_url) {
        imagePart = `
          <img
            src="${launch.image.image_url}"
            alt="${launch.name}"
            class="w-full h-full object-cover"
          />
        `;
      }
    }

    cartona += `
      <div
        class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
      >

        <div
          class="relative h-48 bg-slate-900/50 flex items-center justify-center"
        >

          ${imagePart}

          <div class="absolute top-3 right-3">

            <span
              class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
            >
              ${launch.status.abbrev}
            </span>

          </div>

        </div>


        <div class="p-5">

          <div class="mb-3">

            <h4
              class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
            >
              ${launch.name}
            </h4>

            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${provider}
            </p>

          </div>


          <div class="space-y-2 mb-4">

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>

              <span class="text-slate-300">
                ${getLaunchDate(launch.net)}
              </span>
            </div>


            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>

              <span class="text-slate-300">
                ${getLaunchTime(launch.net)}
              </span>
            </div>


            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>

              <span class="text-slate-300">
                ${rocket}
              </span>
            </div>


            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>

              <span class="text-slate-300 line-clamp-1">
                ${location}
              </span>
            </div>

          </div>


          <div
            class="flex items-center gap-2 pt-4 border-t border-slate-700"
          >

            <button
              class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
            >
              Details
            </button>

            <button
              class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
            >
              <i class="far fa-heart"></i>
            </button>

          </div>

        </div>

      </div>
    `;
  }

  launchesGrid.innerHTML = cartona;
};
//Planets

const getPlanets = async function () {
  try {
    const response = await fetch(`${planetsBaseURL}api/planets`);

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    const planetsData = await response.json();

    planetsList = planetsData.bodies;
    displayPlanets(planetsList);
    displayPlanetComparison(planetsList);
  } catch (error) {
    console.log(error);
  }
};

const getPlanetDistanceAU = function (semimajorAxis) {
  const oneAU = 149597870.7;

  const distance = semimajorAxis / oneAU;

  return distance.toFixed(2);
};

const getMoonsCount = function (planet) {
  let moonsCount = 0;

  if (planet.moons) {
    moonsCount = planet.moons.length;
  }

  return moonsCount;
};

const getOrbitalPeriod = function (days) {
  if (days < 365) {
    return Math.round(days) + " days";
  }

  const years = days / 365.25;

  return years.toFixed(1) + " years";
};

const getActualMass = function (planet) {
  if (planet.mass) {
    return planet.mass.massValue * Math.pow(10, planet.mass.massExponent);
  }

  return 0;
};

const getPlanetTypeColor = function (type) {
  if (type === "Terrestrial") {
    return "#9a4f24";
  }

  if (type === "Gas Giant") {
    return "#6d42a8";
  }

  if (type === "Ice Giant") {
    return "#245ca8";
  }

  return "#475569";
};

const getPlanetColor = function (planetId) {
  if (planetId === "mercury") {
    return "#64748b";
  }

  if (planetId === "venus") {
    return "#fb923c";
  }

  if (planetId === "earth") {
    return "#3b82f6";
  }

  if (planetId === "mars") {
    return "#ef4444";
  }

  if (planetId === "jupiter") {
    return "#fdba74";
  }

  if (planetId === "saturn") {
    return "#fde047";
  }

  if (planetId === "uranus") {
    return "#22d3ee";
  }

  if (planetId === "neptune") {
    return "#3b82f6";
  }

  return "#94a3b8";
};

const displayPlanets = function (planets) {
  let cartona = "";

  for (let i = 0; i < planets.length; i++) {
    const planet = planets[i];

    cartona += `
      <div
        class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
        data-planet-id="${planet.id}"
      >

        <div
          class="relative mb-3 h-24 flex items-center justify-center"
        >
          <img
            class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
            src="${planet.image}"
            alt="${planet.englishName}"
          />
        </div>

        <h4 class="font-semibold text-center text-sm">
          ${planet.englishName}
        </h4>

        <p class="text-xs text-slate-400 text-center">
          ${getPlanetDistanceAU(planet.semimajorAxis)} AU
        </p>

      </div>
    `;
  }

  planetsGrid.innerHTML = cartona;

  addPlanetCardEvents();

  for (let i = 0; i < planets.length; i++) {
    if (planets[i].id === "earth") {
      displayPlanetDetails(planets[i]);
      break;
    }
  }
};

const addPlanetCardEvents = function () {
  const planetCards = document.querySelectorAll(".planet-card");

  for (let i = 0; i < planetCards.length; i++) {
    planetCards[i].addEventListener("click", function () {
      const planetId = planetCards[i].getAttribute("data-planet-id");

      for (let j = 0; j < planetsList.length; j++) {
        if (planetsList[j].id === planetId) {
          displayPlanetDetails(planetsList[j]);
        }
      }
    });
  }
};

const displayPlanetDetails = function (planet) {
  planetDetailImage.src = planet.image;

  planetDetailName.textContent = planet.englishName;

  planetDetailDescription.textContent = planet.description;

  planetDistance.textContent =
    (planet.semimajorAxis / 1000000).toFixed(1) + "M km";

  planetRadius.textContent = planet.meanRadius + " km";

  if (planet.mass) {
    planetMass.textContent =
      planet.mass.massValue + " × 10^" + planet.mass.massExponent + " kg";
  } else {
    planetMass.textContent = "N/A";
  }

  planetDensity.textContent = planet.density + " g/cm³";

  planetOrbitalPeriod.textContent = planet.sideralOrbit + " days";

  planetRotation.textContent = planet.sideralRotation + " hours";

  planetMoons.textContent = getMoonsCount(planet);

  planetGravity.textContent = planet.gravity + " m/s²";

  if (planet.discoveredBy) {
    planetDiscoverer.textContent = planet.discoveredBy;
  } else {
    planetDiscoverer.textContent = "Known since antiquity";
  }

  if (planet.discoveryDate) {
    planetDiscoveryDate.textContent = planet.discoveryDate;
  } else {
    planetDiscoveryDate.textContent = "Ancient times";
  }

  planetBodyType.textContent = planet.bodyType;

  if (planet.vol) {
    planetVolume.textContent =
      planet.vol.volValue + " × 10^" + planet.vol.volExponent + " km³";
  } else {
    planetVolume.textContent = "N/A";
  }

  if (planet.mass) {
    planetFactMass.textContent =
      "Mass: " +
      planet.mass.massValue +
      " × 10^" +
      planet.mass.massExponent +
      " kg";
  } else {
    planetFactMass.textContent = "Mass: N/A";
  }

  planetFactGravity.textContent =
    "Surface gravity: " + planet.gravity + " m/s²";

  planetFactDensity.textContent = "Density: " + planet.density + " g/cm³";

  planetFactTilt.textContent = "Axial tilt: " + planet.axialTilt + "°";

  planetPerihelion.textContent =
    (planet.perihelion / 1000000).toFixed(1) + "M km";

  planetAphelion.textContent = (planet.aphelion / 1000000).toFixed(1) + "M km";

  planetEccentricity.textContent = planet.eccentricity;

  planetInclination.textContent = planet.inclination + "°";

  planetAxialTilt.textContent = planet.axialTilt + "°";

  planetTemp.textContent = planet.avgTemp + "°C";

  planetEscape.textContent = (planet.escape / 1000).toFixed(2) + " km/s";
};

const displayPlanetComparison = function (planets) {
  let earthMass = 0;

  for (let i = 0; i < planets.length; i++) {
    if (planets[i].id === "earth") {
      earthMass = getActualMass(planets[i]);
      break;
    }
  }

  let cartona = "";

  for (let i = 0; i < planets.length; i++) {
    const planet = planets[i];

    const diameter = planet.meanRadius * 2;

    let massComparedToEarth = "N/A";

    if (planet.mass && earthMass !== 0) {
      const planetMass = getActualMass(planet);

      massComparedToEarth = (planetMass / earthMass).toFixed(3);
    }

    cartona += `
      <tr class="hover:bg-slate-800/30 transition-colors">

        <td
          class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
        >

          <div
            class="flex items-center space-x-2 md:space-x-3"
          >

            <div
              class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
              style="background-color: ${getPlanetColor(planet.id)}"
            ></div>

            <span
              class="font-semibold text-sm md:text-base whitespace-nowrap"
            >
              ${planet.englishName}
            </span>

          </div>

        </td>


        <td
          class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
        >
          ${getPlanetDistanceAU(planet.semimajorAxis)}
        </td>


        <td
          class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
        >
          ${diameter.toLocaleString("en-US")}
        </td>


        <td
          class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
        >
          ${massComparedToEarth}
        </td>


        <td
          class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
        >
          ${getOrbitalPeriod(planet.sideralOrbit)}
        </td>


        <td
          class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
        >
          ${getMoonsCount(planet)}
        </td>


        <td
          class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap"
        >

<span
  class="px-2 py-1 rounded text-xs text-white"
  style="background-color: ${getPlanetTypeColor(planet.type)}"
>
  ${planet.type}
</span>

        </td>

      </tr>
    `;
  }

  planetComparisonTbody.innerHTML = cartona;
};

const selectedTab = function (eventInfo) {
  eventInfo.preventDefault();

  const clickedNavLink = eventInfo.currentTarget;

  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove("bg-blue-500/10", "text-blue-400");

    navLinks[i].classList.add("text-slate-300", "hover:bg-slate-800");
  }

  clickedNavLink.classList.remove("text-slate-300", "hover:bg-slate-800");

  clickedNavLink.classList.add("bg-blue-500/10", "text-blue-400");

  for (let i = 0; i < appSections.length; i++) {
    appSections[i].classList.add("hidden");
  }

  const selectedSectionId = clickedNavLink.getAttribute("data-section");

  const selectedSection = document.getElementById(selectedSectionId);

  selectedSection.classList.remove("hidden");
};

// Event listeners

loadBtn.addEventListener("click", function () {
  const selectedDate = dataInput.value;

  getAPOD(selectedDate);
});

fullResolutionButton.addEventListener("click", function () {
  if (currentHdUrl != "") {
    window.open(currentHdUrl, "_blank");
  }
});

todayBtn.addEventListener("click", function () {
  getAPOD();
});

dataInput.addEventListener("change", function () {
  selectedDateDisplay.textContent = dataInput.value;
});

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", selectedTab);
}

//API calls
getAPOD();
getLaunches();
getPlanets();
