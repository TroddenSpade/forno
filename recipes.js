(() => {
  const data = window.PizzaData;
  if (!data) return;

  const book = document.getElementById("recipe-book");
  const jump = document.getElementById("recipe-jump");

  // Lightweight, decorative maps keep every recipe connected to its birthplace
  // without relying on an external map or tile service.
  const maps = {
    neapolitan: {
      city: "NAPLES", coordinates: "40.8518° N  ·  14.2681° E", pin: [335, 96],
      art: `<path class="map-land" d="M221 20h299v202H176c33-19 54-38 54-61 0-34-39-43-31-79 5-23 14-40 22-62Z"/><path class="map-water" d="M0 168c67-18 109-4 160 12 44 14 81 4 105-25 14 33-7 58-46 67H0Z"/><path class="map-coast" d="M0 168c67-18 109-4 160 12 44 14 81 4 105-25 14 33-7 58-46 67"/><path class="map-major" d="m245 45 190 135M228 118h260M288 25l-18 154M368 25l-74 160M409 50l-54 137M253 75l189 39"/><path class="map-minor" d="m250 39 173 117M272 32l166 86M236 92l234 74M255 146l179-91M307 29l-36 126M393 30l-80 151M454 65l-72 109"/><text class="map-water-label" x="56" y="202">BAY OF NAPLES</text>`
    },
    italian: {
      city: "ITALY", coordinates: "42.5° N  ·  12.5° E", pin: [314, 111],
      art: `<path class="map-land" d="m235 27 55 4 33 28-9 28 22 26 4 35 29 27-7 12-37-23-14-31-25-6-13-30-25-14-33 2-24-23 14-23 30-1Z"/><path class="map-land" d="m352 184 42-10 29 14-19 18-45-4Z"/><path class="map-land" d="m267 160 15 5-7 26-17-3Z"/><path class="map-major" d="m241 42 67 99 42 39M217 59l88 6M261 94l62-14M287 121l50-8"/><path class="map-minor" d="M205 45h63M232 28l-4 47M279 32l-8 51M246 69l60 7M306 104l33 4"/><text class="map-water-label" x="401" y="114">TYRRHENIAN SEA</text>`
    },
    sicilian: {
      city: "PALERMO, SICILY", coordinates: "38.1157° N  ·  13.3615° E", pin: [251, 77],
      art: `<path class="map-land" d="m100 83 55-31 83-12 60 13 58-3 69 30-43 24-16 49-65 18-47-11-60 23-70-14-42-40 39-22Z"/><path class="map-coast" d="m100 83 55-31 83-12 60 13 58-3 69 30-43 24-16 49-65 18-47-11-60 23-70-14-42-40 39-22Z"/><path class="map-major" d="m159 66 93 57 112-42M126 126l176-4 99 30M251 123l3 48M196 169l54-46"/><path class="map-minor" d="m157 53 49 102M238 40l14 83M298 53l-46 70M356 50l-54 72M119 139l101 12M280 150l76 8"/><text class="map-water-label" x="145" y="211">MEDITERRANEAN SEA</text>`
    },
    tonda: {
      city: "ROME", coordinates: "41.9028° N  ·  12.4964° E", pin: [327, 112],
      art: `<path class="map-land" d="M190 15h330v210H151c34-51 21-129 39-210Z"/><path class="map-water" d="M275 10c-34 45 30 55 7 91-22 34-4 58 23 67 31 11 16 42 4 67h40c18-38 20-63-14-79-25-12-30-30-14-57 25-42-35-51-9-89Z"/><path class="map-major" d="M185 56h269M180 169h314M206 25l222 188M424 25 240 207M369 22l-12 199M202 113h90M345 113h149"/><path class="map-minor" d="M225 42h42M208 77h70M199 146h73M349 46h118M347 77h137M350 146h124M249 22l-19 182M400 26l-16 183M459 25l-14 186M353 188h126"/><circle class="map-landmark" cx="410" cy="116" r="18"/><circle class="map-landmark" cx="410" cy="116" r="12"/><text class="map-water-label" x="273" y="197">TIBER</text>`
    },
    newyork: {
      city: "NEW YORK", coordinates: "40.7128° N  ·  74.0060° W", pin: [331, 106],
      art: `<path class="map-water" d="M150 10h370v220H107c41-69 29-148 43-220Z"/><path class="map-land" d="m305 13 58 6-18 202-68-3Z"/><path class="map-coast" d="m305 13 58 6-18 202-68-3Z"/><path class="map-major" d="m291 30 54 4M287 56l57 4M284 82l57 4M281 108l59 4M279 134l60 4M277 160l62 4M275 186l64 4M296 17l-9 198M321 16l-8 201M345 19l-10 196"/><path class="map-minor" d="M166 53h82M159 83h88M150 113h94M143 143h98M136 173h105M393 48h99M388 79h110M383 110h121M379 141h130M374 172h138M201 22l-32 190M428 19l-20 195M471 21l-17 194"/><text class="map-water-label" x="198" y="207">HUDSON RIVER</text><text class="map-water-label" x="411" y="207">EAST RIVER</text>`
    },
    chicago: {
      city: "CHICAGO", coordinates: "41.8781° N  ·  87.6298° W", pin: [335, 108],
      art: `<path class="map-land" d="M110 15h263c-24 36-18 61 4 87 25 31 9 67-12 123H110Z"/><path class="map-water" d="M373 15h147v210H365c21-56 37-92 12-123-22-26-28-51-4-87Z"/><path class="map-coast" d="M373 15c-24 36-18 61 4 87 25 31 9 67-12 123"/><path class="map-major" d="M142 48h204M136 88h221M130 128h247M124 168h249M118 208h250M178 18l-9 207M236 17l-8 208M294 16l-7 209M348 17l-3 64M357 137l-8 88"/><path class="map-minor" d="M146 67h208M138 108h226M126 148h248M120 188h251M205 17l-8 208M265 17l-8 208M324 17l-7 75M151 32h193M408 42l92 98M403 73l64 66"/><text class="map-water-label" x="398" y="201">LAKE MICHIGAN</text>`
    },
    detroit: {
      city: "DETROIT", coordinates: "42.3314° N  ·  83.0458° W", pin: [319, 88],
      art: `<path class="map-land" d="M109 10h411v129c-52-13-80-1-124 13-53 17-91 9-132-3-52-16-88-10-155 8Z"/><path class="map-water" d="M109 157c67-18 103-24 155-8 41 12 79 20 132 3 44-14 72-26 124-13v91H109Z"/><path class="map-coast" d="M109 157c67-18 103-24 155-8 41 12 79 20 132 3 44-14 72-26 124-13"/><path class="map-major" d="M319 88 164 25M319 88 227 16M319 88 301 10M319 88 382 11M319 88l128-62M319 88l-1 59M319 88 185 143M319 88l144 43M151 52h331M137 112h337"/><path class="map-minor" d="M198 18l-18 127M251 13l-17 127M369 13l-16 130M428 15l-18 120M167 32h294M148 73h334M140 132h111M365 132h118"/><text class="map-water-label" x="283" y="199">DETROIT RIVER</text>`
    }
  };

  function cityMap(key) {
    const map = maps[key];
    return `<svg class="recipe-map" viewBox="0 0 520 240" aria-hidden="true" focusable="false">
      ${map.art}
      <g class="map-pin" transform="translate(${map.pin[0]} ${map.pin[1]})"><circle class="map-pin-pulse" r="20"/><circle class="map-pin-ring" r="10"/><circle class="map-pin-dot" r="4"/></g>
      <text class="map-city" x="28" y="34">${map.city}</text><text class="map-coordinates" x="28" y="49">${map.coordinates}</text>
    </svg>`;
  }

  function weight(value) {
    return value < 10 ? `${value.toFixed(1)} g` : `${Math.round(value)} g`;
  }

  function ingredient(text) {
    return `<label class="ingredient-check"><input type="checkbox"><span>${text}</span></label>`;
  }

  Object.entries(data.styles).forEach(([key, style], index) => {
    const dough = data.calculateDough(key, { count: 1, yeast: "instant" });
    const number = String(index + 1).padStart(2, "0");
    const doughIngredients = [
      `${weight(dough.flour)} ${style.flourLabel}`,
      `${weight(dough.water)} water, at room temperature`,
      `${weight(dough.salt)} fine sea salt`,
      `${weight(dough.yeast)} instant dry yeast`
    ];
    if (dough.oil > 0) doughIngredients.push(`${weight(dough.oil)} extra-virgin olive oil`);
    if (dough.sugar > 0) doughIngredients.push(`${weight(dough.sugar)} sugar`);

    const jumpLink = document.createElement("a");
    jumpLink.href = `#${key}`;
    jumpLink.textContent = `${number} · ${style.shortName}`;
    jump.append(jumpLink);

    const article = document.createElement("article");
    article.className = "recipe-article";
    article.id = key;
    article.style.setProperty("--recipe-accent", style.accent);
    article.setAttribute("aria-labelledby", `${key}-title`);
    article.innerHTML = `
      <header class="recipe-banner">
        ${cityMap(key)}
        <div class="recipe-banner-copy">
          <span class="recipe-number">RECIPE ${number} / 07</span>
          <h2 id="${key}-title">${style.name}</h2>
          <p class="recipe-tagline">${style.tagline}</p>
        </div>
        <div class="recipe-origin"><span>${style.origin}</span></div>
      </header>
      <p class="recipe-description">${style.description}</p>
      <div class="recipe-meta">
        <div><span>Makes</span><strong>1 pizza · ${dough.size.label}</strong></div>
        <div><span>Fermentation</span><strong>${data.fermentation[style.fermentation].label}</strong></div>
        <div><span>Home oven</span><strong>${style.homeTemperature}</strong></div>
        <div><span>Bake time</span><strong>${style.homeTime}</strong></div>
      </div>
      <div class="recipe-body">
        <section class="recipe-ingredients" aria-labelledby="${key}-ingredients">
          <h3 id="${key}-ingredients"><span>01</span> Ingredients</h3>
          <div class="ingredient-group">
            <h4>For the dough · ${style.hydration}% hydration</h4>
            ${doughIngredients.map(ingredient).join("")}
          </div>
          <div class="ingredient-group">
            <h4>For the topping</h4>
            ${style.toppings.map(ingredient).join("")}
          </div>
          <p class="recipe-note"><span>✳</span><span>${style.notes}</span></p>
        </section>
        <section class="recipe-method" aria-labelledby="${key}-method">
          <h3 id="${key}-method"><span>02</span> The method</h3>
          <ol class="method-list">
            ${style.method.map((step, stepIndex) => `
              <li>
                <span class="method-step-number">${String(stepIndex + 1).padStart(2, "0")}</span>
                <h4>${step.title}</h4>
                <p>${step.text}</p>
              </li>`).join("")}
          </ol>
        </section>
      </div>
      <footer class="recipe-footer">
        <span>Ingredient quantities make one ${dough.size.label} pizza.</span>
        <a href="index.html#calculator">Adjust this dough in the calculator ↗</a>
      </footer>`;
    book.append(article);
  });

  document.getElementById("current-year").textContent = new Date().getFullYear();

  // Content is rendered from the shared recipe data, so restore deep links
  // after the corresponding article has entered the document.
  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
})();
