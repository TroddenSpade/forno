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
      art: `<path class="map-water" d="M-20 151c79-20 137-1 184 11 43 11 69 3 91-24 22 38-3 80-52 102H-20Z"/><path class="map-land" d="M255-20h290v280H213c39-27 57-60 42-102-12-33-43-43-31-81 9-28 21-53 31-97Z"/><path class="map-coast" d="M-5 151c75-17 125-1 169 11 43 11 69 3 91-24 19 32 3 68-35 91"/><path class="map-waves" d="M25 181h52m20 13h62m-112 20h77m45-31h35"/><path class="map-major" d="M264 31c27 26 42 53 46 86s23 54 60 67M276 151c40-8 70-25 92-52 26-31 54-43 93-44"/><path class="map-route" d="M235 170c44-13 67-39 100-74 31-33 65-52 111-59"/><path class="map-minor" d="M301 43c43 2 77 16 105 43M291 83c38 7 67 25 89 53M378 27c-3 34 5 62 26 86"/><path class="map-park" d="M244 132c17-9 35-8 48 2l-10 17c-17 3-30-2-41-9Z"/><g class="map-trees"><circle cx="256" cy="137" r="3"/><circle cx="269" cy="139" r="3"/><circle cx="280" cy="136" r="3"/></g><path class="map-mountain" d="m433 93 20-29 22 29Z"/><path class="map-mountain-cap" d="m446 74 7-10 8 11-7-3Z"/><text class="map-place-label" x="349" y="77">CENTRO STORICO</text><text class="map-place-label" x="225" y="174">LUNGOMARE</text><text class="map-place-label" x="429" y="107">VESUVIUS</text><text class="map-water-label" x="38" y="222">BAY OF NAPLES</text>`
    },
    italian: {
      city: "ITALY", coordinates: "42.5° N  ·  12.5° E", pin: [314, 111],
      art: `<path class="map-water" d="M-20-20h540v280H-20Z"/><path class="map-land" d="m205 31 34-17 51 8 33 29-9 27 22 27 4 34 30 29-8 14-37-24-14-30-26-7-12-29-26-14-32 3-24-24 14-22 20-4Z"/><path class="map-land" d="m350 187 43-12 31 14-20 20-47-5Z"/><path class="map-land" d="m266 157 17 7-8 30-18-5Z"/><path class="map-region" d="M218 51c30 4 55 2 78-5M260 79l52 1M276 103l53-7M297 127l39-4M324 148l27-9"/><path class="map-route" d="M247 38c20 25 43 50 67 73 18 18 29 35 39 54"/><path class="map-major" d="M209 56c28 7 57 8 88 4M284 113c13 1 25 0 37-4"/><g class="map-city-dots"><circle cx="247" cy="38" r="3"/><circle cx="354" cy="157" r="3"/><circle cx="384" cy="192" r="3"/></g><text class="map-place-label" x="217" y="31">MILAN</text><text class="map-place-label" x="323" y="108">ROME</text><text class="map-place-label" x="361" y="155">NAPLES</text><text class="map-place-label" x="386" y="215">SICILY</text><text class="map-water-label" x="403" y="118">ADRIATIC SEA</text><text class="map-water-label" x="126" y="150">TYRRHENIAN SEA</text>`
    },
    sicilian: {
      city: "PALERMO, SICILY", coordinates: "38.1157° N  ·  13.3615° E", pin: [251, 77],
      art: `<path class="map-water" d="M-20-20h560v280H-20Z"/><path class="map-land" d="m91 84 64-34 82-12 61 14 58-4 73 31-45 27-17 47-66 20-47-13-60 24-72-14-43-41 39-23Z"/><path class="map-coast" d="m91 84 64-34 82-12 61 14 58-4 73 31-45 27-17 47-66 20-47-13-60 24-72-14-43-41 39-23Z"/><path class="map-region" d="M237 40c-4 41 2 80 17 120M155 51c22 42 34 84 39 133M298 52c-10 36-6 73 3 108"/><path class="map-major" d="M118 106c45-35 90-50 137-44 57 7 105 23 153 31M194 184c32-40 74-64 127-73"/><path class="map-route" d="M116 105c47-34 91-47 135-42 35 4 66 13 98 23"/><path class="map-park" d="m335 111 31-19 27 22-10 29-35 4-22-18Z"/><path class="map-mountain" d="m342 132 22-31 24 31Z"/><path class="map-mountain-cap" d="m355 113 9-12 9 12-9-4Z"/><g class="map-city-dots"><circle cx="409" cy="84" r="3"/><circle cx="362" cy="153" r="3"/><circle cx="190" cy="177" r="3"/></g><text class="map-place-label" x="207" y="65">PALERMO</text><text class="map-place-label" x="394" y="72">MESSINA</text><text class="map-place-label" x="370" y="163">CATANIA</text><text class="map-place-label" x="332" y="95">ETNA</text><text class="map-place-label" x="155" y="195">AGRIGENTO</text><path class="map-waves" d="M81 44h55m292 145h45M50 196h55m258-121h37"/><text class="map-water-label" x="167" y="222">MEDITERRANEAN SEA</text>`
    },
    tonda: {
      city: "ROME", coordinates: "41.9028° N  ·  12.4964° E", pin: [327, 112],
      art: `<path class="map-land" d="M171-20h380v280H139c28-64 15-166 32-280Z"/><path class="map-water" d="M267-20c-26 51 30 66 7 112-20 39-1 61 29 72 32 12 19 55 5 96h43c19-48 23-80-15-99-27-13-31-35-15-64 25-45-33-61-8-117Z"/><path class="map-coast" d="M287-10c-19 46 31 62 9 105-22 42 1 61 31 73 31 12 18 48 7 75"/><path class="map-major" d="M344 31c27 33 48 69 63 111M187 165c70-10 128-11 186 2 43 10 82 8 124-3M364 25l-18 90"/><path class="map-route" d="M359 39c-9 27-19 50-32 73-13 24-17 46-13 70"/><path class="map-minor" d="M210 77c27 5 48 4 67-2M202 120c26 5 48 5 72 0M382 77c34 4 65 2 98-5M384 136c35 6 68 5 103-2"/><path class="map-park" d="m343 26 70-8 17 37-61 20-29-17Z"/><g class="map-trees"><circle cx="359" cy="40" r="4"/><circle cx="378" cy="34" r="4"/><circle cx="397" cy="42" r="4"/><circle cx="380" cy="54" r="4"/></g><path class="map-park" d="m199 135 42-14 21 21-15 28-48-7Z"/><circle class="map-landmark" cx="424" cy="132" r="18"/><circle class="map-landmark" cx="424" cy="132" r="12"/><path class="map-neighborhood" d="m349 87 58-9 26 32-15 45-61-2-19-32Z"/><text class="map-place-label" x="350" y="19">VILLA BORGHESE</text><text class="map-place-label" x="396" y="164">COLOSSEUM</text><text class="map-place-label" x="199" y="187">TRASTEVERE</text><text class="map-place-label" x="350" y="106">CENTRO</text><text class="map-water-label" x="273" y="210">RIVER TIBER</text>`
    },
    newyork: {
      city: "NEW YORK", coordinates: "40.7128° N  ·  74.0060° W", pin: [331, 106],
      art: `<path class="map-water" d="M-20-20h560v280H-20Z"/><path class="map-land" d="M-20-20h245l-20 280H-20ZM405-20h135v280H352l20-57 24-28-18-36 26-36-15-34 26-35Z"/><path class="map-land map-manhattan" d="m293-12 66 5-18 235-71-3Z"/><path class="map-coast" d="m293-12 66 5-18 235-71-3Z"/><path class="map-park" d="m306 24 35 3-7 73-35-3Z"/><path class="map-major" d="m282 115 65 5M279 151l64 5M276 187l65 4M309 104l-6 117M337 104l-7 119"/><path class="map-minor" d="m302 110 45 3M299 132l46 4M295 169l47 3M316 105l-6 116"/><path class="map-route" d="M312 103c12 29 14 59 5 91-3 11-2 21 4 31"/><path class="map-neighborhood" d="m279 154 61 5-4 47-60-4Z"/><path class="map-bridge" d="m342 145 56-20M337 183l50-17"/><g class="map-city-dots"><circle cx="399" cy="125" r="3"/><circle cx="386" cy="166" r="3"/></g><text class="map-place-label" x="300" y="19">CENTRAL PARK</text><text class="map-place-label" x="347" y="112">MIDTOWN</text><text class="map-place-label" x="278" y="218">LOWER MANHATTAN</text><text class="map-place-label" x="405" y="119">BROOKLYN</text><path class="map-waves" d="M235 46h28m-33 66h29m120-74h20m-31 177h20"/><text class="map-water-label" x="220" y="211">HUDSON RIVER</text><text class="map-water-label" x="365" y="224">EAST RIVER</text>`
    },
    chicago: {
      city: "CHICAGO", coordinates: "41.8781° N  ·  87.6298° W", pin: [335, 108],
      art: `<path class="map-land" d="M91-20h286c-26 43-18 75 5 106 27 37 11 93-18 174H91Z"/><path class="map-water" d="M377-20h163v280H364c29-81 45-137 18-174-23-31-31-63-5-106Z"/><path class="map-coast" d="M377-10c-23 40-16 68 5 96 27 37 11 93-18 174"/><path class="map-water map-river" d="M132 92h115c34 0 52 10 70 26l32 5-2 12-37-5c-20-17-36-25-63-25H132Zm114 0c12-25 22-46 24-74l10 1c-2 31-12 53-23 76Z"/><path class="map-major" d="M143 52h195M137 157h216M187 10l-9 224M276 8l-8 146M340 18l-5 61"/><path class="map-minor" d="M148 32h189M140 181h211M219 10l-8 221M310 11l-7 63"/><path class="map-route" d="M335 27c-2 40 1 75 11 106 8 24 8 48 1 74"/><path class="map-neighborhood" d="m280 108 69 3-8 65-67-2Z"/><path class="map-park" d="m350 145 25 3-12 70-29-3Z"/><path class="map-park" d="m177 120 44-3 2 28-47 3Z"/><path class="map-bridge" d="m354 92 63-8M363 106l46-6"/><g class="map-city-dots"><circle cx="299" cy="141" r="3"/><circle cx="195" cy="134" r="3"/></g><text class="map-place-label" x="288" y="102">THE LOOP</text><text class="map-place-label" x="350" y="231">GRANT PARK</text><text class="map-place-label" x="383" y="82">NAVY PIER</text><text class="map-place-label" x="153" y="84">CHICAGO RIVER</text><path class="map-waves" d="M411 39h69m-57 30h44m-69 91h73m-92 42h58"/><text class="map-water-label" x="403" y="225">LAKE MICHIGAN</text>`
    },
    detroit: {
      city: "DETROIT", coordinates: "42.3314° N  ·  83.0458° W", pin: [319, 88],
      art: `<path class="map-land" d="M89-20h451v161c-53-14-83-2-136 14-51 15-91 9-137-5-51-15-102-9-178 10Z"/><path class="map-land" d="M89 214c74-20 122-24 178-10 47 12 88 18 137 4 53-16 83-27 136-14v66H89Z"/><path class="map-water" d="M89 160c76-19 127-25 178-10 46 14 86 20 137 5 53-16 83-28 136-14v53c-53-13-83-2-136 14-49 14-90 8-137-4-56-14-104-10-178 10Z"/><path class="map-coast" d="M89 160c76-19 127-25 178-10 46 14 86 20 137 5 53-16 83-28 136-14M89 214c74-20 122-24 178-10 47 12 88 18 137 4 53-16 83-27 136-14"/><path class="map-island" d="m388 166 63-10 29 10-18 14-61 8-26-9Z"/><path class="map-major" d="M319 88 302 4M319 88 207 21M319 88 142 119M319 88l116-66M319 88l106 47M151 56h287"/><path class="map-minor" d="M207 20l-15 119M389 17l-14 123M155 35h270M180 108h71M368 105h79"/><path class="map-route" d="M319 88 303 5"/><path class="map-neighborhood" d="m276 70 82-4 16 52-91 19-24-32Z"/><path class="map-park" d="m306 99 29-4 9 19-31 8-13-10Z"/><path class="map-bridge" d="m139 170 67 28m-58-35 67 28M151 168l-4 24m48-10-4 24"/><g class="map-city-dots"><circle cx="232" cy="80" r="3"/><circle cx="413" cy="97" r="3"/></g><text class="map-place-label" x="283" y="65">DOWNTOWN</text><text class="map-place-label" x="305" y="140">CAMPUS MARTIUS</text><text class="map-place-label" x="178" y="75">CORKTOWN</text><text class="map-place-label" x="414" y="91">EASTERN MARKET</text><text class="map-place-label" x="407" y="161">BELLE ISLE</text><text class="map-place-label" x="146" y="215">WINDSOR, CANADA</text><path class="map-waves" d="M238 177h40m59 9h32"/><text class="map-water-label" x="264" y="194">DETROIT RIVER</text>`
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
