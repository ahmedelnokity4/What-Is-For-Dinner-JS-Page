var recipes = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "Classic Italian pasta with eggs, cheese and crispy pancetta",
    imgCover: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
    prepTime: "10 min",
    cookTime: "20 min",
    totalTime: 30,
    servings: "4 people",
    difficulty: "Easy",
    category: "Italian",
    ratingsAverage: 4.8,
    ratingsQuantity: 234,
    ingredients: [
      "400g spaghetti",
      "150g pancetta, diced",
      "3 large eggs",
      "1 cup grated parmesan",
      "2 garlic cloves",
      "Black pepper",
      "Salt for the pasta water"
    ],
    instructions: [
      "Boil the spaghetti in salted water until al dente.",
      "Fry the pancetta with the garlic until crispy, then remove the garlic.",
      "Whisk the eggs with the parmesan and plenty of black pepper.",
      "Drain the pasta, keeping one cup of the cooking water.",
      "Off the heat, mix the pasta with the pancetta and the egg mixture.",
      "Add a little pasta water until the sauce is creamy. Serve right away."
    ],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Take the pan off the heat before adding the eggs so they don't scramble",
      "Use eggs at room temperature for a smoother sauce",
      "Save some pasta water, it makes the sauce silky",
      "Grate the cheese fresh for the best taste"
    ]
  },
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    imgCover: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    prepTime: "10 min",
    cookTime: "15 min",
    totalTime: 25,
    servings: "2 people",
    difficulty: "Easy",
    category: "Seafood",
    ratingsAverage: 4.9,
    ratingsQuantity: 187,
    ingredients: [
      "2 salmon fillets",
      "3 tablespoons honey",
      "4 garlic cloves, minced",
      "2 tablespoons soy sauce",
      "1 tablespoon lemon juice",
      "1 tablespoon olive oil",
      "Sesame seeds"
    ],
    instructions: [
      "Mix the honey, garlic, soy sauce and lemon juice in a small bowl.",
      "Season the salmon with salt and pepper.",
      "Heat the oil and cook the salmon skin-side up for 4 minutes.",
      "Flip the salmon and pour the sauce over it.",
      "Cook for 4 more minutes while spooning the sauce on top.",
      "Sprinkle with sesame seeds and serve with rice or vegetables."
    ],
    nutrition: { calories: "380 kcal", protein: "35g", carbs: "28g", fat: "14g", fiber: "0g", sodium: "720mg" },
    tips: [
      "The salmon is ready when it flakes easily with a fork",
      "Don't move the fish in the first minutes to get a golden crust",
      "Let the sauce bubble a little so it becomes sticky",
      "Serve with steamed broccoli for a full meal"
    ]
  },
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    imgCover: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop",
    prepTime: "15 min",
    cookTime: "25 min",
    totalTime: 40,
    servings: "4 people",
    difficulty: "Intermediate",
    category: "Asian",
    ratingsAverage: 4.7,
    ratingsQuantity: 312,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon sugar",
      "Fresh basil leaves"
    ],
    instructions: [
      "Cook the curry paste in a pot for 1 minute until it smells good.",
      "Add half of the coconut milk and stir well.",
      "Add the chicken and cook for about 5 minutes.",
      "Add the rest of the coconut milk, the vegetables, fish sauce and sugar.",
      "Simmer for 15 minutes until the vegetables are soft.",
      "Add the basil leaves and serve hot with rice."
    ],
    nutrition: { calories: "420 kcal", protein: "26g", carbs: "22g", fat: "26g", fiber: "5g", sodium: "890mg" },
    tips: [
      "Use more or less curry paste to control how spicy it is",
      "Full-fat coconut milk makes the creamiest sauce",
      "Add hard vegetables first and soft ones later",
      "Fresh basil at the end gives the best smell"
    ]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    imgCover: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    prepTime: "15 min",
    cookTime: "20 min",
    totalTime: 35,
    servings: "4 people",
    difficulty: "Easy",
    category: "American",
    ratingsAverage: 4.6,
    ratingsQuantity: 421,
    ingredients: [
      "500g ground beef",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce"
    ],
    instructions: [
      "Divide the beef into 4 balls and press them into patties.",
      "Season both sides with salt and pepper.",
      "Cook the patties on a hot pan for 4 minutes on each side.",
      "Put the cheese on top for the last minute and cover the pan.",
      "Toast the buns lightly.",
      "Build the burgers with lettuce, tomato, onion, pickles and sauce."
    ],
    nutrition: { calories: "650 kcal", protein: "38g", carbs: "42g", fat: "35g", fiber: "2g", sodium: "920mg" },
    tips: [
      "Don't press the burger while cooking, it keeps it juicy",
      "Make a small dent in the middle so the patty stays flat",
      "Let the patties rest for 2 minutes before serving",
      "Toasted buns don't get soggy"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Tender chicken in a rich, creamy tomato curry sauce",
    imgCover: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
    prepTime: "20 min",
    cookTime: "40 min",
    totalTime: 60,
    servings: "4 people",
    difficulty: "Intermediate",
    category: "Indian",
    ratingsAverage: 4.8,
    ratingsQuantity: 356,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala spice",
      "1 onion, chopped",
      "3 garlic cloves",
      "1 can crushed tomatoes",
      "1/2 cup cream",
      "Fresh coriander"
    ],
    instructions: [
      "Mix the chicken with yogurt and half of the spices. Leave for 15 minutes.",
      "Cook the chicken in a hot pan until golden, then take it out.",
      "Fry the onion and garlic in the same pan until soft.",
      "Add the rest of the spices and the tomatoes. Simmer for 15 minutes.",
      "Stir in the cream and put the chicken back in.",
      "Cook for 10 more minutes and top with coriander."
    ],
    nutrition: { calories: "490 kcal", protein: "40g", carbs: "18g", fat: "28g", fiber: "4g", sodium: "820mg" },
    tips: [
      "The longer the chicken stays in the yogurt, the softer it gets",
      "Cook the spices in oil for a minute to wake up the flavor",
      "Serve with rice or warm naan bread",
      "It tastes even better the next day"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Simple homemade pizza with tomato, mozzarella and basil",
    imgCover: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
    prepTime: "90 min",
    cookTime: "15 min",
    totalTime: 105,
    servings: "2 people",
    difficulty: "Intermediate",
    category: "Italian",
    ratingsAverage: 4.7,
    ratingsQuantity: 512,
    ingredients: [
      "300g flour",
      "1 teaspoon dry yeast",
      "200ml warm water",
      "1/2 cup tomato sauce",
      "200g mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt"
    ],
    instructions: [
      "Mix the flour, yeast, salt, water and oil into a soft dough.",
      "Knead for 10 minutes, cover and let it rise for 1 hour.",
      "Heat the oven to the highest temperature.",
      "Roll out the dough and spread the tomato sauce on it.",
      "Add the mozzarella and bake for 10 to 15 minutes.",
      "Add fresh basil and a little olive oil before serving."
    ],
    nutrition: { calories: "720 kcal", protein: "30g", carbs: "88g", fat: "26g", fiber: "4g", sodium: "1100mg" },
    tips: [
      "A very hot oven gives a crispy base",
      "Don't put too much sauce or the pizza gets soggy",
      "Dry the mozzarella with a paper towel first",
      "Put the basil on after baking so it stays green"
    ]
  },
  {
    name: "Beef Tacos",
    description: "Spicy ground beef in crunchy shells with fresh toppings",
    imgCover: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
    prepTime: "10 min",
    cookTime: "15 min",
    totalTime: 25,
    servings: "4 people",
    difficulty: "Easy",
    category: "Mexican",
    ratingsAverage: 4.6,
    ratingsQuantity: 298,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "2 tablespoons taco spice",
      "Lettuce, shredded",
      "2 tomatoes, diced",
      "Grated cheese",
      "Sour cream",
      "1 lime"
    ],
    instructions: [
      "Cook the beef in a pan, breaking it into small pieces.",
      "Add the taco spice and a little water. Cook for 5 minutes.",
      "Warm the taco shells in the oven for 3 minutes.",
      "Fill each shell with beef.",
      "Top with lettuce, tomato, cheese and sour cream.",
      "Squeeze some lime on top and serve."
    ],
    nutrition: { calories: "540 kcal", protein: "32g", carbs: "30g", fat: "32g", fiber: "4g", sodium: "760mg" },
    tips: [
      "Warm shells are crunchier and break less",
      "Put out all the toppings so everyone builds their own",
      "Add a little chili for extra heat",
      "Fresh lime juice makes everything taste brighter"
    ]
  },
  {
    name: "Lasagna Bolognese",
    description: "Layers of pasta, rich meat sauce and creamy bechamel",
    imgCover: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800&auto=format&fit=crop",
    prepTime: "30 min",
    cookTime: "60 min",
    totalTime: 90,
    servings: "6 people",
    difficulty: "Advanced",
    category: "Italian",
    ratingsAverage: 4.9,
    ratingsQuantity: 445,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "1 onion, chopped",
      "1 can crushed tomatoes",
      "3 tablespoons butter",
      "3 tablespoons flour",
      "700ml milk",
      "200g mozzarella",
      "Parmesan cheese"
    ],
    instructions: [
      "Cook the onion and beef, add the tomatoes and simmer for 20 minutes.",
      "Melt the butter, stir in the flour, then add the milk slowly to make bechamel.",
      "In a baking dish, make layers: meat sauce, pasta sheets, bechamel.",
      "Repeat the layers 3 times.",
      "Cover the top with mozzarella and parmesan.",
      "Bake at 180°C for 40 minutes until golden."
    ],
    nutrition: { calories: "680 kcal", protein: "36g", carbs: "54g", fat: "34g", fiber: "3g", sodium: "980mg" },
    tips: [
      "Let the lasagna rest 15 minutes before cutting",
      "Whisk the bechamel all the time so it has no lumps",
      "A slow-cooked meat sauce has more flavor",
      "Cover with foil for the first 20 minutes so the top doesn't burn"
    ]
  },
  {
    name: "Tomato Soup",
    description: "Smooth roasted tomato soup with cream and fresh herbs",
    imgCover: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    prepTime: "15 min",
    cookTime: "45 min",
    totalTime: 60,
    servings: "4 people",
    difficulty: "Easy",
    category: "Mediterranean",
    ratingsAverage: 4.5,
    ratingsQuantity: 167,
    ingredients: [
      "1kg ripe tomatoes",
      "1 onion",
      "4 garlic cloves",
      "2 tablespoons olive oil",
      "500ml vegetable broth",
      "1/2 cup cream",
      "Fresh parsley",
      "Pumpkin seeds"
    ],
    instructions: [
      "Cut the tomatoes and onion and put them on a tray with the garlic.",
      "Pour olive oil on top and roast at 200°C for 30 minutes.",
      "Put everything in a pot with the broth and boil for 10 minutes.",
      "Blend the soup until it is smooth.",
      "Stir in the cream and taste for salt.",
      "Serve with parsley and pumpkin seeds on top."
    ],
    nutrition: { calories: "210 kcal", protein: "5g", carbs: "20g", fat: "13g", fiber: "5g", sodium: "540mg" },
    tips: [
      "Roasting the tomatoes makes the soup sweeter",
      "Be careful when blending hot soup, fill the blender halfway",
      "Add a little sugar if the tomatoes are sour",
      "Serve with toasted bread"
    ]
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, fresh vegetables and tahini",
    imgCover: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
    prepTime: "20 min",
    cookTime: "20 min",
    totalTime: 40,
    servings: "2 people",
    difficulty: "Easy",
    category: "Healthy",
    ratingsAverage: 4.5,
    ratingsQuantity: 156,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "1 cucumber, diced",
      "Kalamata olives",
      "Feta cheese",
      "Fresh parsley",
      "3 tablespoons tahini",
      "1 lemon"
    ],
    instructions: [
      "Wash the quinoa well, then cook it in 2 cups of water for 15 minutes.",
      "Let the quinoa cool a little.",
      "Cut the tomatoes, cucumber and parsley.",
      "Mix the tahini with lemon juice and a little water.",
      "Put the quinoa in bowls and add the vegetables, olives and feta.",
      "Pour the tahini sauce on top."
    ],
    nutrition: { calories: "450 kcal", protein: "16g", carbs: "52g", fat: "20g", fiber: "8g", sodium: "620mg" },
    tips: [
      "Washing quinoa removes its bitter taste",
      "Fluff the quinoa with a fork after cooking",
      "You can keep it in the fridge for 3 days",
      "Add chickpeas for more protein"
    ]
  }
];
