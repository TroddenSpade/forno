window.PizzaToppings = [
  {
    id: "margherita",
    name: "Margherita",
    subtitle: "Pomodoro · mozzarella · basilico",
    category: "classic",
    description: "Italy’s minimalist masterpiece, balancing sweet tomato, creamy mozzarella and fragrant basil.",
    base: "Tomato, mozzarella and basil",
    ingredients: [
      "100 g tomato passata",
      "110 g fior di latte mozzarella",
      "6 fresh basil leaves",
      "1 tbsp extra virgin olive oil",
      "1 pinch fine sea salt"
    ],
    tags: ["classic", "vegetarian"],
    spice: 0,
    accent: "#D94B3D",
    visual: ["tomato", "mozzarella", "basil"]
  },
  {
    id: "marinara",
    name: "Marinara",
    subtitle: "Pomodoro · aglio · origano",
    category: "classic",
    description: "A bold, cheese-free Neapolitan classic with tomato, garlic, oregano and olive oil.",
    base: "Tomato, garlic and oregano",
    ingredients: [
      "110 g tomato passata",
      "1 thinly sliced garlic clove",
      "1 tsp dried oregano",
      "1 tbsp extra virgin olive oil",
      "4 fresh basil leaves",
      "1 pinch fine sea salt"
    ],
    tags: ["classic", "vegetarian"],
    spice: 0,
    accent: "#C83E32",
    visual: ["tomato", "garlic", "basil"]
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    subtitle: "Tomato · mozzarella · spicy salami",
    category: "meat",
    description: "Crisp-edged pepperoni cups bring smoky heat to a rich tomato and mozzarella base.",
    base: "Tomato and mozzarella",
    ingredients: [
      "90 g tomato passata",
      "110 g low-moisture mozzarella",
      "55 g sliced pepperoni",
      "1 tbsp extra virgin olive oil",
      "1 pinch dried oregano"
    ],
    tags: ["meat", "classic"],
    spice: 1,
    accent: "#B83232",
    visual: ["tomato", "mozzarella", "pepperoni", "salami"]
  },
  {
    id: "diavola",
    name: "Diavola",
    subtitle: "Pomodoro · mozzarella · salame piccante",
    category: "meat",
    description: "Spicy salami and chilli flakes give this fiery Italian favourite a lingering warmth.",
    base: "Tomato and mozzarella",
    ingredients: [
      "100 g tomato passata",
      "100 g fior di latte mozzarella",
      "60 g spicy salami",
      "½ tsp chilli flakes",
      "1 tbsp extra virgin olive oil"
    ],
    tags: ["classic", "meat"],
    spice: 3,
    accent: "#A92525",
    visual: ["tomato", "mozzarella", "salami", "pepper"]
  },
  {
    id: "quattro-formaggi",
    name: "Quattro Formaggi",
    subtitle: "Mozzarella · gorgonzola · fontina · parmigiano",
    category: "white",
    description: "Four distinctive cheeses melt together into a creamy, savoury white pizza with gentle blue notes.",
    base: "Four cheeses, no tomato",
    ingredients: [
      "100 g fior di latte mozzarella",
      "40 g gorgonzola dolce",
      "30 g fontina cheese",
      "25 g grated Parmigiano Reggiano",
      "1 tsp extra virgin olive oil",
      "1 pinch black pepper",
      "3 fresh basil leaves"
    ],
    tags: ["classic", "vegetarian", "white"],
    spice: 0,
    accent: "#D5A84B",
    visual: ["mozzarella", "cheeses", "basil"]
  },
  {
    id: "capricciosa",
    name: "Capricciosa",
    subtitle: "Prosciutto cotto · carciofi · funghi · olive",
    category: "classic",
    description: "Ham, artichokes, mushrooms and olives create a generous medley of savoury Italian flavours.",
    base: "Tomato and mozzarella",
    ingredients: [
      "90 g tomato passata",
      "100 g fior di latte mozzarella",
      "45 g cooked ham",
      "35 g quartered artichoke hearts",
      "35 g sliced button mushrooms",
      "25 g black olives",
      "1 tbsp extra virgin olive oil"
    ],
    tags: ["classic", "meat"],
    spice: 0,
    accent: "#9C6745",
    visual: ["tomato", "mozzarella", "ham", "artichoke", "mushroom", "olive"]
  },
  {
    id: "quattro-stagioni",
    name: "Quattro Stagioni",
    subtitle: "Quattro sapori · quattro stagioni",
    category: "classic",
    description: "Four distinct topping quarters celebrate ham, artichokes, mushrooms and olives in harmonious balance.",
    base: "Tomato and mozzarella",
    ingredients: [
      "90 g tomato passata",
      "100 g fior di latte mozzarella",
      "40 g cooked ham",
      "30 g quartered artichoke hearts",
      "30 g sliced button mushrooms",
      "20 g black olives",
      "1 tbsp extra virgin olive oil"
    ],
    tags: ["classic", "meat"],
    spice: 0,
    accent: "#B47743",
    visual: ["tomato", "mozzarella", "ham", "artichoke", "mushroom", "olive"]
  },
  {
    id: "prosciutto-e-funghi",
    name: "Prosciutto e Funghi",
    subtitle: "Prosciutto cotto · funghi · mozzarella",
    category: "classic",
    description: "Delicate cooked ham and earthy mushrooms make a comforting, timeless pizzeria combination.",
    base: "Tomato and mozzarella",
    ingredients: [
      "90 g tomato passata",
      "100 g fior di latte mozzarella",
      "50 g cooked ham",
      "60 g sliced button mushrooms",
      "1 tsp extra virgin olive oil",
      "1 pinch dried oregano"
    ],
    tags: ["classic", "meat"],
    spice: 0,
    accent: "#A66C4A",
    visual: ["tomato", "mozzarella", "ham", "mushroom"]
  },
  {
    id: "prosciutto-e-rucola",
    name: "Prosciutto e Rucola",
    subtitle: "Crudo · rucola · scaglie di parmigiano",
    category: "classic",
    description: "Silky cured ham, peppery rocket and Parmesan shavings finish this elegantly balanced pizza.",
    base: "Tomato and mozzarella",
    ingredients: [
      "90 g tomato passata",
      "100 g fior di latte mozzarella",
      "50 g prosciutto crudo",
      "20 g wild rocket",
      "15 g Parmigiano Reggiano shavings",
      "1 tbsp extra virgin olive oil"
    ],
    tags: ["classic", "meat"],
    spice: 0,
    accent: "#768447",
    visual: ["tomato", "mozzarella", "ham", "arugula", "cheeses"]
  },
  {
    id: "vegetariana",
    name: "Vegetariana",
    subtitle: "Verdure dell’orto · pomodoro · mozzarella",
    category: "vegetarian",
    description: "Colourful peppers, mushrooms, red onion and olives bring garden freshness to every slice.",
    base: "Tomato, mozzarella and vegetables",
    ingredients: [
      "100 g tomato passata",
      "100 g fior di latte mozzarella",
      "35 g sliced bell peppers",
      "40 g sliced button mushrooms",
      "30 g sliced red onion",
      "25 g black olives",
      "1 tbsp extra virgin olive oil"
    ],
    tags: ["vegetarian"],
    spice: 0,
    accent: "#65844B",
    visual: ["tomato", "mozzarella", "pepper", "mushroom", "onion", "olive"]
  },
  {
    id: "hawaiian",
    name: "Hawaiian",
    subtitle: "Ham · pineapple · mozzarella",
    category: "meat",
    description: "Sweet pineapple and savoury ham divide opinion while delivering an irresistibly tropical contrast.",
    base: "Tomato and mozzarella",
    ingredients: [
      "90 g tomato passata",
      "110 g low-moisture mozzarella",
      "55 g cooked ham",
      "60 g pineapple chunks",
      "1 tbsp extra virgin olive oil"
    ],
    tags: ["meat", "classic"],
    spice: 0,
    accent: "#D49A38",
    visual: ["tomato", "mozzarella", "ham", "pineapple"]
  },
  {
    id: "bbq-chicken",
    name: "BBQ Chicken",
    subtitle: "Smoky barbecue · chicken · red onion",
    category: "meat",
    description: "Smoky barbecue sauce, tender chicken and sweet red onion make a bold modern favourite.",
    base: "Barbecue sauce and mozzarella",
    ingredients: [
      "70 g barbecue sauce",
      "110 g low-moisture mozzarella",
      "90 g cooked chicken pieces",
      "30 g sliced red onion",
      "1 tbsp extra virgin olive oil"
    ],
    tags: ["meat", "white"],
    spice: 1,
    accent: "#7E4934",
    visual: ["mozzarella", "chicken", "onion"]
  },
  {
    id: "meat-lovers",
    name: "Meat Lovers",
    subtitle: "Pepperoni · sausage · ham · bacon",
    category: "meat",
    description: "Four hearty meats layer smoke, spice and savoury richness over a classic tomato base.",
    base: "Tomato, mozzarella and four meats",
    ingredients: [
      "90 g tomato passata",
      "110 g low-moisture mozzarella",
      "45 g sliced pepperoni",
      "45 g crumbled Italian sausage",
      "40 g cooked ham",
      "35 g chopped smoked bacon",
      "1 pinch dried oregano"
    ],
    tags: ["meat"],
    spice: 1,
    accent: "#873D32",
    visual: ["tomato", "mozzarella", "pepperoni", "sausage", "ham", "bacon"]
  },
  {
    id: "mortadella-pistachio",
    name: "Mortadella & Pistachio",
    subtitle: "Mortadella · pistacchio · stracciatella",
    category: "white",
    description: "Silky mortadella, creamy stracciatella and nutty pistachios create a luxurious Bologna-inspired white pizza.",
    base: "Mozzarella, mortadella and pistachio",
    ingredients: [
      "100 g fior di latte mozzarella",
      "60 g thinly sliced mortadella",
      "30 g stracciatella cheese",
      "20 g pistachio pesto",
      "10 g chopped pistachios",
      "1 tsp extra virgin olive oil"
    ],
    tags: ["meat", "white"],
    spice: 0,
    accent: "#91A66A",
    visual: ["mozzarella", "mortadella", "pistachio", "cheeses"]
  }
];
