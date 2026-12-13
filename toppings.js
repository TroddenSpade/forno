(() => {
  const pizzas = window.PizzaToppings || [];
  const grid = document.getElementById("pizza-menu-grid");
  const search = document.getElementById("menu-search");
  const results = document.getElementById("menu-results");
  const empty = document.getElementById("menu-empty");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  let activeFilter = "all";

  const positions = [[119, 62], [167, 93], [159, 151], [103, 170], [66, 118], [119, 116]];

  function shape(token, index) {
    const shapes = {
      basil: `<path d="M-14 4C-11-13 6-17 15-12 14 3 4 13-12 12Z" fill="#477640"/><path d="m-11 9 21-17" stroke="#92a96d" stroke-width="1"/>`,
      arugula: `<path d="M-15 9c3-5-2-11 4-12 1-6 7-5 8 0 7-5 13 0 9 5 8 3 4 9-1 8-4 8-12 5-12 1Z" fill="#4f7f43"/><path d="M-10 10 7-2" stroke="#a0b879"/>`,
      pepperoni: `<circle r="15" fill="#b54332" stroke="#8f3128" stroke-width="2"/><circle cx="-5" cy="-4" r="2" fill="#e5906b"/><circle cx="5" cy="5" r="2" fill="#792c25"/><circle cx="6" cy="-6" r="1.5" fill="#e5906b"/>`,
      salami: `<circle r="14" fill="#a9342c" stroke="#80271f" stroke-width="2"/><path d="m-7-5 3 2m6 6 3 2m2-11 2 2m-13 9 2 1" stroke="#efaa89" stroke-width="2"/>`,
      mushroom: `<path d="M-14 0C-13-16 12-17 15 0Z" fill="#d8c2a0" stroke="#a18b6c"/><path d="M-5 0h10l3 13H-8Z" fill="#eee0bd"/><path d="M-8-3h17" stroke="#9c8568"/>`,
      ham: `<path d="M-16-10Q0-16 16-8L12 11Q-2 16-15 8Z" fill="#dfa092" stroke="#c47e74"/><path d="M-10-5Q0 0 11-4" fill="none" stroke="#f3c0ad" stroke-width="2"/>`,
      artichoke: `<path d="M0-15 13 8 0 14-13 8Z" fill="#8d9c68"/><path d="M0-10v19M0 1l8 5M0 3l-8 5" stroke="#c0c78e" stroke-width="1.5"/>`,
      olive: `<circle r="8" fill="#454b32"/><circle r="3.5" fill="#d7b875"/>`,
      pepper: `<path d="M-14 7Q-3-13 14-4" fill="none" stroke="#78954b" stroke-width="6" stroke-linecap="round"/><path d="M-13 5Q-2-10 12-4" fill="none" stroke="#a6b960" stroke-width="2"/>`,
      onion: `<path d="M-14 7Q-3-14 14-3M-10 10Q0-7 11 0" fill="none" stroke="#a57c9b" stroke-width="3" stroke-linecap="round"/>`,
      pineapple: `<path d="m-12-9 22-2 3 18-22 3Z" fill="#ebc552" stroke="#d3a83c"/><path d="m-5-8 2 16m6-17 3 15" stroke="#f8df82"/>`,
      chicken: `<path d="m-13-8 18-5 10 10-5 14-20-1-5-9Z" fill="#d6aa78" stroke="#b9895d"/><path d="m-6-5 10 8" stroke="#ecc79a" stroke-width="2"/>`,
      sausage: `<circle r="12" fill="#9c5a3d" stroke="#79442f" stroke-width="2"/><circle cx="-4" cy="-3" r="2" fill="#c88a61"/><circle cx="4" cy="4" r="2" fill="#6e3e2d"/>`,
      bacon: `<path d="M-17-7-12-12 17 7l-5 8Z" fill="#a9503e"/><path d="M-12-8 12 9" stroke="#e5a181" stroke-width="3"/>`,
      cheeses: `<path d="M-15-4-6-14 10-11 16 4 4 13-12 9Z" fill="#f2dfaa"/><circle cx="-5" cy="-4" r="2.5" fill="#d4bb7f"/><circle cx="6" cy="3" r="3" fill="#d4bb7f"/>`,
      mortadella: `<circle r="18" fill="#e3a59a" stroke="#ca867e"/><circle cx="-6" cy="-4" r="2" fill="#f6dfca"/><circle cx="6" cy="5" r="2" fill="#f6dfca"/><circle cx="7" cy="-7" r="2" fill="#819359"/>`,
      pistachio: `<g fill="#758e4f"><ellipse cx="-8" cy="-4" rx="4" ry="7" transform="rotate(-35 -8 -4)"/><ellipse cx="5" cy="4" rx="4" ry="7" transform="rotate(35 5 4)"/><ellipse cx="8" cy="-8" rx="3" ry="5"/></g>`,
      garlic: `<path d="M-13 7Q-8-12 8-10 17 3 5 11Z" fill="#f4e6c5" stroke="#d2bf9c"/><path d="M-7 6Q-3-5 7-7" fill="none" stroke="#d8c6a4"/>`,
      mozzarella: `<path d="M-18-4-9-15 8-13 18-2 11 13-6 16-17 7Z" fill="#f7e7b5" opacity=".9"/>`
    };
    return shapes[token] || "";
  }

  function pizzaIllustration(pizza) {
    const hasTomato = pizza.visual.includes("tomato");
    const sauce = pizza.id === "bbq-chicken" ? "#82513c" : hasTomato ? "#b94732" : "#e7cc91";
    const toppingArt = pizza.visual.map((token, tokenIndex) => {
      if (token === "tomato") return "";
      const count = token === "mozzarella" ? 5 : 3;
      return Array.from({ length: count }, (_, index) => {
        const point = positions[(index * 2 + tokenIndex) % positions.length];
        const angle = (tokenIndex * 47 + index * 61) % 180;
        const scale = token === "mortadella" ? ".9" : token === "olive" || token === "pistachio" ? ".8" : ".75";
        return `<g transform="translate(${point[0]} ${point[1]}) rotate(${angle}) scale(${scale})">${shape(token, index)}</g>`;
      }).join("");
    }).join("");

    return `<svg class="menu-pizza-art" viewBox="0 0 240 240" aria-hidden="true">
      <ellipse cx="124" cy="131" rx="102" ry="99" fill="rgba(62,45,26,.15)"/>
      <path d="M120 17c57-2 103 44 103 101 1 57-44 104-102 105-59 1-104-44-105-102C15 64 62 19 120 17Z" fill="#d89b52" stroke="#bd793c" stroke-width="3"/>
      <path d="M120 31c50-1 90 38 90 87 0 51-39 90-89 91-51 1-90-38-91-88-1-49 39-88 90-90Z" fill="${sauce}"/>
      <path d="M120 40c43 1 79 33 81 76 3 45-32 80-78 82-46 2-80-30-82-75-2-45 33-81 79-83Z" fill="#edcf86" opacity="${hasTomato ? ".84" : ".96"}"/>
      <g fill="#9f602f" opacity=".65"><ellipse cx="55" cy="53" rx="7" ry="3" transform="rotate(-35 55 53)"/><ellipse cx="180" cy="54" rx="6" ry="3" transform="rotate(35 180 54)"/><ellipse cx="201" cy="161" rx="7" ry="3" transform="rotate(70 201 161)"/><ellipse cx="65" cy="192" rx="6" ry="3"/></g>
      ${toppingArt}
    </svg>`;
  }

  function pizzaCard(pizza, index) {
    const heat = ["No heat", "Gentle heat", "Hot", "Fiery"][pizza.spice];
    const vegetarian = pizza.tags.includes("vegetarian");
    return `<article class="menu-pizza-card" id="${pizza.id}" style="--pizza-accent:${pizza.accent}">
      <div class="menu-pizza-visual">
        <span class="menu-card-number">${String(index + 1).padStart(2, "0")} / 14</span>
        <span class="menu-diet-badge">${vegetarian ? "VEGETARIAN" : pizza.tags.includes("white") ? "WHITE PIZZA" : "PIZZERIA FAVORITE"}</span>
        ${pizzaIllustration(pizza)}
      </div>
      <div class="menu-pizza-content">
        <div class="menu-pizza-title"><div><h3>${pizza.name}</h3><p>${pizza.subtitle}</p></div><span class="menu-heat heat-${pizza.spice}">${heat}</span></div>
        <p class="menu-pizza-description">${pizza.description}</p>
        <div class="menu-ingredients"><span>FOR ONE 30 CM PIZZA</span><ul>${pizza.ingredients.map((item) => `<li>${item}</li>`).join("")}</ul></div>
        <a href="index.html#calculator" class="menu-dough-link">Make the dough for this pizza <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
  }

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const visible = pizzas.filter((pizza) => {
      const matchesFilter = activeFilter === "all" || pizza.tags.includes(activeFilter);
      const searchable = [pizza.name, pizza.subtitle, pizza.description, pizza.base, ...pizza.ingredients].join(" ").toLocaleLowerCase();
      return matchesFilter && searchable.includes(query);
    });

    grid.innerHTML = visible.map((pizza) => pizzaCard(pizza, pizzas.indexOf(pizza))).join("");
    empty.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    results.textContent = visible.length === pizzas.length
      ? `Showing all ${pizzas.length} pizzas`
      : `Showing ${visible.length} ${visible.length === 1 ? "pizza" : "pizzas"}`;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      render();
    });
  });
  search.addEventListener("input", render);
  document.getElementById("clear-menu").addEventListener("click", () => {
    activeFilter = "all";
    search.value = "";
    filterButtons.forEach((button) => {
      const selected = button.dataset.filter === "all";
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    render();
    search.focus();
  });

  document.getElementById("current-year").textContent = new Date().getFullYear();
  render();
})();
