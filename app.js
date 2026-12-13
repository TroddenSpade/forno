(() => {
  const data = window.PizzaData;
  if (!data) return;

  const $ = (id) => document.getElementById(id);
  const form = $("dough-form");
  const styleSelect = $("pizza-style");
  const sizeSelect = $("pizza-size");
  const countInput = $("pizza-count");
  const hydrationInput = $("hydration");
  const fermentationSelect = $("fermentation");

  Object.entries(data.styles).forEach(([key, style]) => {
    styleSelect.add(new Option(`${style.name} — ${style.tagline}`, key));
  });
  Object.entries(data.fermentation).forEach(([key, option]) => {
    fermentationSelect.add(new Option(option.label, key));
  });

  function selectedYeast() {
    return form.querySelector('input[name="yeast"]:checked').value;
  }

  function setStyleDefaults() {
    const style = data.styles[styleSelect.value];
    sizeSelect.replaceChildren();
    style.sizes.forEach((size, index) => sizeSelect.add(new Option(size.label, index)));
    sizeSelect.value = style.defaultSize;
    hydrationInput.min = style.hydrationRange[0];
    hydrationInput.max = style.hydrationRange[1];
    hydrationInput.value = style.hydration;
    fermentationSelect.value = style.fermentation;
    $("style-note").textContent = style.tagline + ". " + style.description.split(".")[0] + ".";
  }

  function formatWeight(amount) {
    if (amount < 10) return `${amount.toFixed(1)} g`;
    return `${Math.round(amount)} g`;
  }

  function updateRange() {
    const min = Number(hydrationInput.min);
    const max = Number(hydrationInput.max);
    const progress = ((Number(hydrationInput.value) - min) / (max - min)) * 100;
    hydrationInput.style.background = `linear-gradient(to right, var(--tomato) ${progress}%, #dedfd6 ${progress}%)`;
    $("hydration-value").textContent = `${hydrationInput.value}%`;
  }

  function calculate() {
    const result = data.calculateDough(styleSelect.value, {
      sizeIndex: Number(sizeSelect.value),
      count: Number(countInput.value),
      hydration: Number(hydrationInput.value),
      fermentation: fermentationSelect.value,
      yeast: selectedYeast()
    });
    const { style } = result;

    $("result-title").textContent = style.name;
    $("result-origin").textContent = style.origin;
    $("result-summary").textContent = `${result.count} × ${formatWeight(result.ballWeight)} dough ${result.count === 1 ? "ball" : "balls"} · ${result.size.label} · ${data.fermentation[result.fermentationKey].label}`;
    $("flour-label").textContent = style.flourLabel;
    $("flour-amount").textContent = formatWeight(result.flour);
    $("water-amount").textContent = formatWeight(result.water);
    $("salt-amount").textContent = formatWeight(result.salt);
    $("yeast-amount").textContent = formatWeight(result.yeast);
    $("yeast-label").textContent = data.yeast[result.yeastKey].label;
    $("water-percent").textContent = `${result.hydration}%`;
    $("salt-percent").textContent = `${style.salt}%`;
    $("yeast-percent").textContent = `${Number(result.yeastPercentage.toFixed(2))}%`;
    $("oil-percent").textContent = `${style.oil}%`;
    $("sugar-percent").textContent = `${style.sugar}%`;
    $("oil-amount").textContent = formatWeight(result.oil);
    $("sugar-amount").textContent = formatWeight(result.sugar);
    $("oil-row").hidden = style.oil === 0;
    $("sugar-row").hidden = style.sugar === 0;
    $("total-weight").textContent = formatWeight(result.totalWeight);
    $("ball-weight").textContent = formatWeight(result.ballWeight);
    $("home-temperature").textContent = style.homeTemperature;
    $("result-tip-text").textContent = style.notes;
    $("view-recipe").href = `recipes.html#${styleSelect.value}`;
    updateRange();
  }

  styleSelect.addEventListener("change", () => {
    setStyleDefaults();
    calculate();
  });
  form.addEventListener("input", (event) => {
    if (event.target === countInput && countInput.value === "") return;
    calculate();
  });
  form.addEventListener("change", calculate);
  countInput.addEventListener("change", () => {
    const value = Math.round(Number(countInput.value) || 1);
    countInput.value = Math.min(24, Math.max(1, value));
    calculate();
  });
  $("count-minus").addEventListener("click", () => {
    countInput.value = Math.max(1, Number(countInput.value) - 1);
    calculate();
  });
  $("count-plus").addEventListener("click", () => {
    countInput.value = Math.min(24, Number(countInput.value) + 1);
    calculate();
  });
  $("print-recipe").addEventListener("click", () => window.print());
  $("current-year").textContent = new Date().getFullYear();

  setStyleDefaults();
  calculate();
})();
