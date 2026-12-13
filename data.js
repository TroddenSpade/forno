window.PizzaData = {
  styles: {
    neapolitan: {
      name: "Neapolitan",
      shortName: "Neapolitan",
      origin: "Naples, Italy",
      tagline: "Soft, airy & leopard-spotted",
      description: "A tender, puffy rim with a thin center and those unmistakable charred spots. Simple ingredients, a light touch, and a fiercely hot oven do the magic.",
      defaultSize: 1,
      sizes: [
        { label: "25 cm / 10 in", weight: 220 },
        { label: "30 cm / 12 in", weight: 250 },
        { label: "32 cm / 13 in", weight: 280 }
      ],
      hydration: 65,
      hydrationRange: [58, 70],
      salt: 2.8,
      oil: 0,
      sugar: 0,
      fermentation: "cold",
      temperature: "450–500°C / 850–950°F",
      time: "60–90 seconds",
      homeTemperature: "275°C / 530°F+",
      homeTime: "6–8 minutes",
      flourLabel: '00 flour',
      notes: "Use a pizza stone or steel and preheat for at least 45 minutes. Keep the rim untouched while shaping.",
      accent: "#c94f38",
      toppings: ["125 g canned San Marzano tomatoes, crushed", "125 g fior di latte or fresh mozzarella, torn and drained", "Fresh basil leaves", "Extra-virgin olive oil", "A small pinch of fine sea salt"],
      method: [
        { title: "Mix & rest", text: "Dissolve the yeast in the water. Mix in the flour until no dry patches remain, then add salt and bring the dough together. Cover and rest for 20 minutes." },
        { title: "Knead gently", text: "Knead for 8–10 minutes until smooth and elastic. The dough should be soft and slightly tacky, not stiff. Shape into a tight ball." },
        { title: "Ferment", text: "Cold-proof in a sealed container for 24–72 hours. For same-day dough, proof at room temperature for 6–8 hours instead. Divide into 250 g balls 4 hours before baking and let them relax, covered." },
        { title: "Shape by hand", text: "Press from the center outward with your fingertips, leaving a 2 cm rim. Stretch over your knuckles to about 30 cm. Never use a rolling pin—the rim needs that trapped air." },
        { title: "Top lightly", text: "Spread a thin layer of tomato over the center. Add drained mozzarella, a few basil leaves, and a small drizzle of olive oil. Less topping means a better bake." },
        { title: "Bake hot", text: "In a pizza oven, bake at 450–500°C for 60–90 seconds, turning as needed. At home, use a fully preheated steel or stone at your oven's highest setting for 6–8 minutes." }
      ]
    },
    italian: {
      name: "Classic Italian",
      shortName: "Italian",
      origin: "Italy",
      tagline: "Balanced, golden & versatile",
      description: "The everyday Italian classic: a little olive oil in the dough, a crisp golden underside, and a soft but structured crumb. An easygoing canvas for your favorite toppings.",
      defaultSize: 0,
      sizes: [
        { label: "30 cm / 12 in", weight: 280 },
        { label: "35 cm / 14 in", weight: 380 },
        { label: "40 cm / 16 in", weight: 500 }
      ],
      hydration: 62,
      hydrationRange: [55, 68],
      salt: 2.5,
      oil: 3,
      sugar: 0,
      fermentation: "overnight",
      temperature: "300–330°C / 570–625°F",
      time: "3–5 minutes",
      homeTemperature: "250°C / 480°F+",
      homeTime: "8–12 minutes",
      flourLabel: '00 or bread flour',
      notes: "A pizza steel gives the closest result to a professional deck oven. Add delicate cured meats after baking.",
      accent: "#d79737",
      toppings: ["100 g tomato passata", "150 g low-moisture mozzarella, grated", "60 g mushrooms, thinly sliced", "40 g prosciutto cotto or cooked ham", "1 tsp dried oregano", "Olive oil and fresh basil, to finish"],
      method: [
        { title: "Make the dough", text: "Mix flour and yeast, then add water and olive oil. When a shaggy dough forms, add the salt and knead for 10–12 minutes until smooth." },
        { title: "First rise", text: "Cover and let rise for 1 hour at room temperature. Transfer to the refrigerator for 18–24 hours, or continue with a 2-hour room-temperature rise." },
        { title: "Divide & relax", text: "Divide into 280 g pieces and shape into balls. Cover and leave at room temperature for 2 hours, until supple and visibly puffy." },
        { title: "Stretch", text: "On a lightly floured surface, press and stretch each ball into a 30 cm round, leaving a narrow rim. Transfer to a floured peel." },
        { title: "Add toppings", text: "Spread passata almost to the rim. Scatter mozzarella, mushrooms, and ham evenly, then finish with oregano and a little olive oil." },
        { title: "Bake & finish", text: "Bake on a preheated stone or steel at the hottest oven setting for 8–12 minutes. Add fresh basil after baking and serve immediately." }
      ]
    },
    sicilian: {
      name: "Sicilian",
      shortName: "Sicilian",
      origin: "Sicily, Italy",
      tagline: "Thick, pillowy & olive-oil rich",
      description: "A generous, focaccia-like crust with a golden fried base and an open, cloud-soft interior. Baked in a rectangular pan and made for sharing.",
      defaultSize: 0,
      sizes: [
        { label: "25 × 35 cm pan", weight: 550 },
        { label: "30 × 40 cm pan", weight: 750 },
        { label: "35 × 45 cm pan", weight: 950 }
      ],
      hydration: 75,
      hydrationRange: [65, 85],
      salt: 2.5,
      oil: 4,
      sugar: 0,
      fermentation: "cold",
      temperature: "250°C / 480°F",
      time: "15–20 minutes",
      homeTemperature: "250°C / 480°F",
      homeTime: "15–20 minutes",
      flourLabel: "Bread flour",
      notes: "A well-oiled metal pan is essential for the crisp bottom. The dough is wet; oiled hands work better than extra flour.",
      accent: "#b85c35",
      toppings: ["250 g tomato passata", "2 garlic cloves, finely grated", "250 g low-moisture mozzarella, cubed", "80 g pecorino or parmesan, grated", "2 tsp dried oregano", "2 tbsp olive oil, plus more for the pan", "Fresh basil, to finish"],
      method: [
        { title: "Mix the wet dough", text: "Whisk flour and yeast. Add water and mix until fully hydrated, then add salt and olive oil. The dough will be sticky—this is exactly right." },
        { title: "Build strength", text: "Rest for 20 minutes. With wet hands, perform three sets of stretch-and-folds, resting 20 minutes between each set. Refrigerate for 24–72 hours." },
        { title: "Prepare the pan", text: "Pour 2 tablespoons olive oil into a 25 × 35 cm metal pan. Transfer the dough to the pan and gently coax it toward the corners. Rest 30 minutes if it springs back." },
        { title: "Final proof", text: "Cover and proof at room temperature for 2–3 hours until very airy. Dimple the surface lightly without knocking out the gas." },
        { title: "Par-bake", text: "Bake at 250°C on the lowest rack for 8 minutes. Mix passata with garlic and a pinch of salt, then spread over the dough. Add mozzarella, pecorino, and oregano." },
        { title: "Finish & release", text: "Bake another 8–12 minutes until deeply golden. Lift an edge to check the bottom; it should be crisp and browned. Rest 5 minutes before cutting into squares." }
      ]
    },
    tonda: {
      name: "Tonda Romana",
      shortName: "Tonda Romana",
      origin: "Rome, Italy",
      tagline: "Thin, round & delicately crisp",
      description: "Rome's round pizza is rolled exceptionally thin, with a brittle, cracker-like edge and just enough chew. Olive oil and lower hydration create its signature snap.",
      defaultSize: 0,
      sizes: [
        { label: "28 cm / 11 in", weight: 220 },
        { label: "30 cm / 12 in", weight: 250 },
        { label: "35 cm / 14 in", weight: 340 }
      ],
      hydration: 58,
      hydrationRange: [52, 64],
      salt: 2.5,
      oil: 4,
      sugar: 0,
      fermentation: "overnight",
      temperature: "300°C / 570°F",
      time: "5–7 minutes",
      homeTemperature: "250°C / 480°F+",
      homeTime: "8–10 minutes",
      flourLabel: '00 flour',
      notes: "Roll evenly and thinly. Unlike Neapolitan pizza, tonda should have no tall, airy rim.",
      accent: "#9e493b",
      toppings: ["100 g tomato passata", "150 g fior di latte, thinly sliced and drained", "2 tbsp pecorino romano, grated", "6–8 thin zucchini ribbons", "1 tsp dried oregano", "Extra-virgin olive oil"],
      method: [
        { title: "Mix & knead", text: "Combine flour and yeast. Add water and olive oil, mix to a dough, then add salt. Knead for 10–12 minutes until completely smooth and firm." },
        { title: "Cold ferment", text: "Cover and rest 30 minutes, then refrigerate for 18–24 hours. This develops flavor while keeping the dough easy to roll thin." },
        { title: "Divide & warm", text: "Divide into 250 g pieces, form tight balls, and rest at room temperature for 2 hours. Preheat a stone or steel at 250°C or your oven's maximum." },
        { title: "Roll it thin", text: "With a rolling pin, roll each ball into an even 30 cm round, about 2–3 mm thick. Prick the center lightly with a fork, leaving the outer edge untouched." },
        { title: "Top sparingly", text: "Spread a very thin layer of passata to the edge. Arrange mozzarella and zucchini evenly without overloading, then add pecorino and oregano." },
        { title: "Bake until crisp", text: "Bake for 8–10 minutes until the edges are deep golden and the underside is crisp. Drizzle with olive oil, slice, and enjoy immediately." }
      ]
    },
    newyork: {
      name: "New York",
      shortName: "New York",
      origin: "New York, USA",
      tagline: "Wide, foldable & satisfyingly chewy",
      description: "Big, thin slices with a crisp underside, a chewy fold, and just enough flop. Bread flour and a touch of sugar deliver that beloved slice-shop character.",
      defaultSize: 1,
      sizes: [
        { label: "35 cm / 14 in", weight: 450 },
        { label: "40 cm / 16 in", weight: 560 },
        { label: "45 cm / 18 in", weight: 700 }
      ],
      hydration: 62,
      hydrationRange: [58, 68],
      salt: 2.2,
      oil: 2,
      sugar: 1.5,
      fermentation: "cold",
      temperature: "315°C / 600°F",
      time: "6–8 minutes",
      homeTemperature: "275°C / 530°F",
      homeTime: "8–12 minutes",
      flourLabel: "High-protein bread flour",
      notes: "Use low-moisture whole-milk mozzarella. Let the baked pizza cool for 2 minutes so the cheese sets before slicing.",
      accent: "#d56738",
      toppings: ["180 g canned whole tomatoes, blended", "1 garlic clove, grated", "1 tsp dried oregano", "½ tsp sugar", "250 g low-moisture whole-milk mozzarella, shredded", "30 g parmesan, finely grated", "Olive oil, to finish"],
      method: [
        { title: "Mix the dough", text: "Combine flour, yeast, sugar, and salt. Add water and olive oil, then knead for 10–12 minutes until smooth, strong, and slightly tacky." },
        { title: "Develop flavor", text: "Place in an oiled container and refrigerate for 48–72 hours. The long, cool fermentation improves both flavor and browning." },
        { title: "Prepare to bake", text: "Remove the dough 2–3 hours before baking. Divide into 560 g balls and let them proof, covered. Preheat a steel or stone at 275°C for 45–60 minutes." },
        { title: "Stretch wide", text: "Stretch one ball to 40 cm, leaving a slim rim. Transfer to a semolina-dusted peel; the dough should be thin enough to see a faint shadow through the center." },
        { title: "Sauce & cheese", text: "Mix tomatoes, garlic, oregano, sugar, and a pinch of salt. Spread a thin layer over the dough, then add mozzarella in an even but not heavy layer." },
        { title: "Bake & slice", text: "Bake 8–12 minutes, rotating once, until mottled golden. Finish with parmesan and olive oil. Rest 2 minutes, cut into 8 wide slices, and fold away." }
      ]
    },
    chicago: {
      name: "Chicago Deep Dish",
      shortName: "Chicago",
      origin: "Chicago, USA",
      tagline: "Buttery, towering & unapologetically rich",
      description: "A biscuit-like, buttery crust pressed up a deep pan, layered with cheese first and chunky tomatoes on top. Part pizza, part pie, entirely magnificent.",
      defaultSize: 0,
      sizes: [
        { label: "23 cm / 9 in pan", weight: 450 },
        { label: "25 cm / 10 in pan", weight: 520 },
        { label: "30 cm / 12 in pan", weight: 700 }
      ],
      hydration: 60,
      hydrationRange: [52, 65],
      salt: 2,
      oil: 8,
      sugar: 2,
      fermentation: "same",
      temperature: "220°C / 425°F",
      time: "30–40 minutes",
      homeTemperature: "220°C / 425°F",
      homeTime: "30–40 minutes",
      flourLabel: "All-purpose flour",
      notes: "Cheese goes down before the sauce to protect the crust. A 5 cm-deep cake pan works if you do not have a deep-dish pan.",
      accent: "#a94032",
      toppings: ["350 g canned whole tomatoes, drained and crushed", "1 garlic clove, grated", "1 tsp dried oregano", "300 g low-moisture mozzarella, sliced", "100 g Italian sausage, cooked and crumbled", "40 g parmesan, grated", "2 tbsp olive oil, plus butter for the pan"],
      method: [
        { title: "Mix a rich dough", text: "Combine flour, yeast, sugar, and salt. Add water and olive oil and knead for 5–7 minutes. The dough should be smooth and supple, not overly elastic." },
        { title: "Rise once", text: "Cover and rise at room temperature for 1½–2 hours, until doubled. Butter a 23 cm deep-dish pan generously, including the sides." },
        { title: "Line the pan", text: "Roll the dough into a 33 cm round. Lift it into the pan, press it across the base and about 4 cm up the sides, then trim any excess." },
        { title: "Layer in reverse", text: "Arrange mozzarella directly over the crust. Add cooked sausage, then spread drained crushed tomatoes on top. Season with garlic, oregano, salt, and parmesan." },
        { title: "Bake slowly", text: "Bake at 220°C for 30–40 minutes. If the rim browns too quickly, shield it loosely with foil. The filling should bubble and the exposed crust should be golden." },
        { title: "Rest before serving", text: "Let the pizza rest in the pan for 10–15 minutes. Run a knife around the edge, remove carefully, and cut into wedges with a sharp knife." }
      ]
    },
    detroit: {
      name: "Detroit",
      shortName: "Detroit",
      origin: "Detroit, USA",
      tagline: "Airy, cheesy & caramelized at the edges",
      description: "A light, high-hydration crumb in a rectangular pan, with cheese pushed right to the edges to form a dark, lacy, caramelized crown. Sauce goes on in racing stripes.",
      defaultSize: 0,
      sizes: [
        { label: "20 × 25 cm pan", weight: 400 },
        { label: "25 × 35 cm pan", weight: 650 },
        { label: "30 × 40 cm pan", weight: 850 }
      ],
      hydration: 70,
      hydrationRange: [65, 80],
      salt: 2.5,
      oil: 2,
      sugar: 0,
      fermentation: "overnight",
      temperature: "275°C / 525°F",
      time: "12–16 minutes",
      homeTemperature: "275°C / 525°F",
      homeTime: "12–16 minutes",
      flourLabel: "Bread flour",
      notes: "Brick cheese is traditional; a mix of low-moisture mozzarella and mild cheddar is a great substitute. Push cheese against the pan edges.",
      accent: "#cf7139",
      toppings: ["250 g low-moisture mozzarella, cubed", "100 g mild cheddar, cubed", "250 g tomato passata", "1 garlic clove, grated", "1 tsp dried oregano", "½ tsp chili flakes (optional)", "60 g pepperoni (optional)", "Olive oil, for the pan"],
      method: [
        { title: "Mix & fold", text: "Mix flour and yeast, then add water. Once hydrated, add salt and olive oil. Rest 20 minutes, then perform two rounds of stretch-and-folds 20 minutes apart." },
        { title: "Ferment", text: "Cover and refrigerate overnight, or for up to 24 hours. Oil a 25 × 35 cm rectangular metal pan generously, including the corners." },
        { title: "Pan & proof", text: "Transfer dough to the pan and stretch gently toward the edges. Rest 15 minutes whenever it resists. Cover and proof for 2–3 hours until puffy and nearly doubled." },
        { title: "Cheese to the edge", text: "Mix mozzarella and cheddar, then distribute evenly, deliberately pressing cubes against all four sides. Add pepperoni if using; do not add the sauce yet." },
        { title: "Bake hot", text: "Bake at 275°C for 12–16 minutes on the lowest rack, until the cheese edge is dark and caramelized. Warm passata with garlic, oregano, and chili flakes while it bakes." },
        { title: "Stripe & serve", text: "Spoon warm sauce over the pizza in two or three lengthwise stripes. Rest 5 minutes, loosen the edges, transfer to a board, and cut into squares." }
      ]
    }
  },
  fermentation: {
    same: { label: "Same day · 6–8 hrs", yeast: 0.5 },
    overnight: { label: "Overnight · 18–24 hrs", yeast: 0.25 },
    cold: { label: "Cold ferment · 48–72 hrs", yeast: 0.1 }
  },
  yeast: {
    instant: { label: "Instant dry yeast", factor: 1 },
    active: { label: "Active dry yeast", factor: 1.25 },
    fresh: { label: "Fresh yeast", factor: 3 }
  }
};

// Baker's percentages are relative to flour, so the flour amount is found
// by dividing total dough weight by the sum of every ingredient percentage.
window.PizzaData.calculateDough = function calculateDough(styleKey, options = {}) {
  const style = this.styles[styleKey];
  const sizeIndex = Number.isInteger(options.sizeIndex) ? options.sizeIndex : style.defaultSize;
  const size = style.sizes[sizeIndex] || style.sizes[style.defaultSize];
  const count = Math.max(1, Number(options.count) || 1);
  const hydration = Number(options.hydration ?? style.hydration);
  const fermentationKey = options.fermentation || style.fermentation;
  const yeastKey = options.yeast || "instant";
  const yeastPercentage = this.fermentation[fermentationKey].yeast * this.yeast[yeastKey].factor;
  const totalWeight = size.weight * count;
  const percentageTotal = 100 + hydration + style.salt + style.oil + style.sugar + yeastPercentage;
  const flour = totalWeight * 100 / percentageTotal;

  return {
    style,
    size,
    count,
    hydration,
    fermentationKey,
    yeastKey,
    flour,
    water: flour * hydration / 100,
    salt: flour * style.salt / 100,
    yeast: flour * yeastPercentage / 100,
    oil: flour * style.oil / 100,
    sugar: flour * style.sugar / 100,
    yeastPercentage,
    totalWeight,
    ballWeight: size.weight
  };
};
