import { PizzaRecipe } from '../types';

export const PIZZA_RECIPE: PizzaRecipe = {
  id: 'pizza',
  title: 'Homemade Yeast-Dough Pizza',
  author: 'Isaiah Gardner',
  course: 'Food & Cultures Class Lab',
  date: 'November 23rd, 2026',
  groupMembers: ['Rashi', 'Dhanvi', 'Isaiah', 'Anika'],
  pageMembers: {
    recipe: 'Rashi',
    grocery: 'Dhanvi',
    tools: 'Rashi',
    terms: 'Dhanvi, Rashi',
    research: 'Isaiah',
  },
  prepTime: '2-Day Lab',
  bakeTime: '12–15 mins',
  ovenTemp: '450°F',
  slideshow: [
    {
      id: 'p1',
      url: 'images/p1.jpeg',
      title: 'Shredding Mozzarella Cheese Block',
    },
    {
      id: 'p2',
      url: 'images/p2.jpeg',
      title: 'Slicing Mushrooms & Green Peppers',
    },
    {
      id: 'p3',
      url: 'images/p3.jpeg',
      title: 'Adding Quick Yeast to Warm Water',
    },
    {
      id: 'p4',
      url: 'images/p4.jpeg',
      title: 'Measuring Flour & Prepping Yeast Mixture',
    },
    {
      id: 'p5',
      url: 'images/p5.jpeg',
      title: 'Pouring Frothy Yeast Water into Flour',
    },
    {
      id: 'p6',
      url: 'images/p6.jpeg',
      title: 'Mixing & Kneading Homemade Dough on Counter',
    },
    {
      id: 'p7',
      url: 'images/p7.jpeg',
      title: 'Brushing Olive Oil onto Dough Ball',
    },
    {
      id: 'p8',
      url: 'images/p8.jpeg',
      title: 'Oiled Dough Ball Ready for Overnight Rest',
    },
    {
      id: 'p9',
      url: 'images/p9.jpeg',
      title: 'Covered Dough Resting in Glass Bowl',
    },
    {
      id: 'p10',
      url: 'images/p10.jpeg',
      title: 'Risen Dough with Air Pockets (Day Two)',
    },
    {
      id: 'p11',
      url: 'images/p11.jpeg',
      title: 'Baking Two Pizzas on Parchment at 450°F',
    },
    {
      id: 'p12',
      url: 'images/p12.jpeg',
      title: 'Checking Baked Pizzas in the Oven',
    },
    {
      id: 'p13',
      url: 'images/p13.jpeg',
      title: 'Final Plated Mushroom, Pepper & Jalapeño Pizza',
    },
  ],
  ingredientStickers: [
    { id: '1', emoji: '🌾', name: 'Flour', color: '#fde68a', tag: '(4½ cups)' },
    { id: '2', emoji: '🫧', name: 'Quick Yeast', color: '#fef08a', tag: '(2¼ tsp)' },
    { id: '3', emoji: '🫒', name: 'Olive Oil', color: '#bef264', tag: '(1-2 tbsp)' },
    { id: '4', emoji: '🍅', name: 'Pizza Sauce', color: '#fca5a5', tag: '(½-1 can)' },
    { id: '5', emoji: '🧀', name: 'Mozzarella', color: '#fef9c3', tag: '(⅓ bar)' },
    { id: '6', emoji: '🌶️', name: 'Jalapeños', color: '#86efac', tag: '(spicy kick)' },
    { id: '7', emoji: '🍄', name: 'Mushrooms', color: '#d6d3d1', tag: '(2-3 sliced)' },
    { id: '8', emoji: '🫑', name: 'Green Pepper', color: '#4ade80', tag: '(¼ diced)' },
    { id: '9', emoji: '🧅', name: 'Onion', color: '#e9d5ff', tag: '(¼ diced)' },
    { id: '10', emoji: '🍍', name: 'Pineapple', color: '#fde047', tag: '(¼ cup)' },
  ],
  likes: [
    {
      title: 'Adding Jalapenos for Flavor and Heat',
      description:
        "Putting jalapenos on the pizza was my favorite part of the lab. The spicy kick from the jalapenos paired really well with the melted mozzarella cheese and savory tomato sauce, giving our group's pizza a bold flavor profile that stood out. Combining the heat of the jalapenos with fresh vegetables like diced onions, peppers, and mushrooms made every bite flavorful and balanced.",
    },
    {
      title: 'Making Homemade Yeast Dough from Scratch',
      description:
        'Preparing the pizza dough on Day One and letting it rest on the counter overnight was a great learning experience. Measuring the warm water carefully so it would activate the quick yeast without killing it, waiting for the mixture to turn frothy, and kneading the dough by hand for 5 to 7 minutes showed me how basic ingredients come together to form a soft, stretchy crust. Watching it rise on the counter and bake into a golden crust made the whole process feel rewarding.',
    },
  ],
  dislikes: [
    {
      title: 'Rolling Out One Large, Sticky Dough',
      description:
        'Working with the dough on Day Two was tricky. Because it sat out on the counter, it felt very soft and sticky to handle. Even after wiping down the counters and dusting the surface with extra flour, the dough kept sticking or stretching unevenly as we tried to roll and shape it into one big pizza for the pan. We had to be careful not to add too much extra flour while rolling, since the recipe warned it would make the baked crust taste dry and floury.',
    },
    {
      title: 'Heavy Prep and Two-Day Cleanup',
      description:
        'Splitting the lab across two class periods meant managing a large amount of dishes, custard cups, cutting boards, and plastic wrap. Between shredding the mozzarella block, dicing all the fresh vegetables, brushing the dough and parchment paper with olive oil, and sanitizing the counters before and after rolling, the cleanup felt repetitive and left us rushing near the end of class to get every tool back into the right cupboard.',
    },
  ],
  summary:
    'The two-day pizza lab was a detailed lesson in dough fermentation, knife skills, and group coordination. Working alongside Rashi, Dhanvi, and Isaiah showed how dividing tasks like measuring dry and wet ingredients, prepping toppings, and organizing tools keeps a multi-step recipe running smoothly. My biggest takeaway was learning how yeast activates in warm water and how proper kneading develops structure in homemade dough, alongside seeing how spicy toppings like jalapenos elevate classic cheese and vegetable combinations. In future baking labs, lightly oiling my hands and controlling how much extra flour I use on the counter will make shaping soft dough much easier.',
  doughIngredients: [
    { name: 'Flour', amount: '4 ½ cups', note: 'Main dough base' },
    { name: 'Quick Yeast', amount: '2 ¼ tsp (1 packet)', note: 'Activated in warm water' },
    { name: 'Salt', amount: '1 tbsp', note: 'Combined with flour' },
    { name: 'Warm Water', amount: '1 ¾ cups', note: 'Warm, not hot' },
    { name: 'Extra Flour', amount: '½ cup', note: 'For counter and kneading into a ball' },
    { name: 'Olive Oil', amount: '1–2 tbsp', note: 'Brushed onto dough ball and parchment' },
    { name: 'Parchment Paper', amount: 'As needed', note: 'Cut to pan size' },
  ],
  toppingGroups: [
    {
      category: 'Sauce Base',
      items: [{ name: 'Pizza Sauce', amount: '½ – 1 can (213 ml)' }],
    },
    {
      category: 'Cheese (Pick One)',
      items: [
        { name: 'Mozzarella', amount: '⅓ bar', note: 'Shredded' },
        { name: 'Cheddar', amount: '⅓ bar' },
        { name: 'Marble', amount: '⅓ bar' },
      ],
    },
    {
      category: 'Vegetables or Fruit (Pick 2–4)',
      items: [
        { name: 'Mushrooms', amount: '2–3', note: 'Sliced' },
        { name: 'Onion', amount: '¼ onion', note: 'Diced' },
        { name: 'Pepper', amount: '¼ pepper', note: 'Sliced/diced' },
        { name: 'Tomato', amount: '½ tomato' },
        { name: 'Olives', amount: '⅛ cup' },
        { name: 'Pineapple', amount: '¼ cup' },
        { name: 'Jalapeños', amount: 'To taste', note: 'Added for bold flavor & heat' },
      ],
    },
    {
      category: 'Meat Options (Pick One, if not vegetarian)',
      items: [
        { name: 'Ham', amount: '2 slices' },
        { name: 'Bacon', amount: '3 slices' },
        { name: 'Halal Bacon', amount: '3 slices' },
        { name: 'Cooked Sausages', amount: '⅛ cup', note: 'Optional' },
        { name: 'Pepperoni', amount: '10 slices' },
      ],
    },
  ],
  dayOneDoughSteps: [
    'Measure the flour and salt into a middle-size bowl and stir until combined; set aside.',
    'Run the water until it is warm, not hot; measure 1 ¾ cups water into a liquid measuring cup.',
    'Measure the yeast into a custard dish.',
    'Combine warm water and yeast in a large mixing bowl and stir to combine.',
    'Let the mixture sit for 5 minutes or until it turns frothy and bubbles form.',
    'Add the flour and salt mixture to the water-yeast mixture. Mix with a spatula until the dough begins to form into a ball. If sticky, add flour 1 tbsp at a time to make it less sticky.',
    'Transfer to a floured surface and knead the dough into a ball for about 5 to 7 minutes, forming a smooth ball shape.',
    'Brush 1 to 2 tablespoons of olive oil on the ball.',
    'Place in a medium or large mixing bowl, cover with plastic wrap, and store overnight.',
  ],
  dayOneToppingsSteps: [
    'Shred the cheese and put it in a small bowl covered with plastic wrap in the fridge.',
    'Wash, peel, cut, or open your vegetable or fruit toppings and place them on a plate with plastic wrap in the fridge.',
    'If meat needs to be cut, cut and put in a custard dish with plastic wrap in the fridge.',
    'Clean your kitchen workstation.',
  ],
  dayTwoSteps: [
    'Preheat your oven to 450°F to prepare for the pizza.',
    'Wipe down counters to prepare for rolling out the dough.',
    'Cut parchment paper to the size of the pan you are using. Brush a small amount of olive oil—not too much or it might make the crust greasy.',
    'Roll out the dough on a floured surface (about ½ cup extra flour; avoid using too much or the dough may taste floury). Divide dough if making individual pizzas.',
    'Transfer the dough to a pizza pan or a baking sheet lined with parchment paper.',
    'Add the pizza sauce, shredded cheese, and your chosen toppings.',
    'Bake for 12 to 15 minutes (add extra time if needed until golden and bubbly).',
    'Take out of the oven and set on top of the stove; wait 5 minutes before cutting and eating since it will be hot.',
    'Plate a slice cleanly for Ms. Levis.',
    'Clean your kitchen completely.',
  ],
  groceryOrder: {
    dairy: ['⅓ bar mozzarella'],
    baking: [
      '4 ½ cups flour',
      '2 ¼ teaspoons quick yeast (1 packet yeast)',
      '1 tbsp salt',
      '½ cup extra flour',
    ],
    fruit: ['¼ cup pineapple'],
    vegetables: ['2–3 mushrooms', '¼ pepper', '¼ onion', 'Jalapeños'],
    other: [
      '1–2 tbsp olive oil',
      'Parchment paper',
      '1 ¾ cups warm water',
      '½ – 1 can (213 ml) pizza sauce',
    ],
  },
  collectedTools: [
    {
      number: 1,
      name: 'Dry/Wet Measuring Spoon',
      purpose:
        'Use the dry and wet measuring spoons to measure both dry and wet ingredients including salt, yeast, olive oil, etc.',
    },
    {
      number: 2,
      name: 'Oven Mitts',
      purpose: 'Oven mitts are used to safely put the pan into and take it out of the 450°F oven.',
    },
    {
      number: 3,
      name: 'Mixing Bowl',
      purpose: 'Use the mixing bowl to combine the water, yeast, flour, and salt to make the dough.',
    },
    {
      number: 4,
      name: 'Custard Dish',
      purpose: 'Used to hold yeast and separate vegetables from fruit (pineapple) into custard dishes.',
    },
    {
      number: 5,
      name: 'Liquid Measuring Cup',
      purpose: 'Used to measure the 1 ¾ cups of warm water accurately for activating the yeast.',
    },
    {
      number: 6,
      name: 'Spatula',
      purpose: 'Use the spatula to mix the flour and wet ingredients together until a dough forms.',
    },
    {
      number: 7,
      name: 'Chef Knife',
      purpose: 'Use the chef knife to dice the onion, cut the pepper, and slice the mushrooms.',
    },
    {
      number: 8,
      name: 'Pizza Pan',
      purpose: 'Transfer the rolled dough onto a parchment-lined pizza pan for baking in the oven.',
    },
    {
      number: 9,
      name: 'Plate',
      purpose: 'Used to present the baked pizza slices neatly for Ms. Levis.',
    },
    {
      number: 10,
      name: 'Spoon',
      purpose: 'A spoon is used to evenly spread the tomato pizza sauce over the pizza dough.',
    },
  ],
  cookingTerms: [
    {
      number: 1,
      term: 'Measure',
      action: 'Measure the flour and salt into a middle-size bowl.',
    },
    {
      number: 2,
      term: 'Stir',
      action: 'Combine warm water and yeast in a large mixing bowl and stir to combine.',
    },
    {
      number: 3,
      term: 'Set',
      action: 'Set the dough mixture aside for 5 minutes until frothy bubbles form.',
    },
    {
      number: 4,
      term: 'Combine',
      action: 'Stir flour and salt into a middle-size bowl until evenly combined.',
    },
    {
      number: 5,
      term: 'Cut',
      action: 'Wash and cut your vegetable, fruit, or meat toppings and store wrapped in the fridge.',
    },
    {
      number: 6,
      term: 'Knead',
      action: 'Transfer to a floured surface and knead the dough into a ball for about 5 to 7 minutes.',
    },
    {
      number: 7,
      term: 'Cover',
      action: 'Cover the oiled dough ball tightly with plastic wrap and store overnight.',
    },
    {
      number: 8,
      term: 'Roll',
      action: 'Roll out the dough on a floured surface into circular pizza bases.',
    },
    {
      number: 9,
      term: 'Wipe',
      action: 'Wipe down and sanitize the counters to prepare for rolling out the dough.',
    },
    {
      number: 10,
      term: 'Brush',
      action: 'Brush 1 to 2 tablespoons of olive oil on the ball of dough and lightly on parchment.',
    },
  ],
  research: {
    origin:
      'Modern pizza originated in Naples, Italy, during the 18th and early 19th centuries as a quick, affordable street food for the working-class poor.',
    whyPeopleLikePizza:
      'People love pizza because of a combination of biological chemistry (rich umami from tomatoes and melted cheese), sensory appeal (crispy crust with gooey toppings), and emotional comfort.',
    topFiveOrders: ['Pepperoni', 'Cheese', 'Deluxe', 'Meat Lovers', 'Hawaiian'],
    topFiveToppings: ['Pepperoni', 'Sausage', 'Mushroom', 'Extra Cheese', 'Bacon'],
    homeAloneMovie:
      'Home Alone made plain cheese pizza an iconic pop culture phenomenon, turning a simple cheese pizza into a classic symbol of childhood independence and comfort food.',
    mostEatenRecord:
      'Geoff Esper holds the record for eating the most pizza in a competitive setting, consuming 83 slices of 10-inch pizza in 10 minutes.',
    biggestPizzaRecord:
      "The world's largest pizza had a total surface area of 1,296.72 square meters (13,957.77 square feet).",
  },
};
