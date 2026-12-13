(() => {
  const data = window.PizzaData;
  if (!data) return;

  const book = document.getElementById("recipe-book");
  const jump = document.getElementById("recipe-jump");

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
