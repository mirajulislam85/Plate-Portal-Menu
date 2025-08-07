const menuData = {
  // Biriyani Items (10 Items)
  Biriyani: [
  { name: "Chicken Biriyani", price: 220, img: "/images/biriyani/chicken-biriyani.webp" },
  { name: "Beef Biriyani", price: 250, img: "/images/biriyani/beef-biriyani.webp" },
  { name: "Mutton Biriyani", price: 320, img: "/images/biriyani/mutton-biriyani.webp" },
  { name: "Kacchi Biriyani", price: 350, img: "/images/biriyani/kacchi-biriyani.webp" },
  { name: "Egg Biriyani", price: 180, img: "/images/biriyani/egg-biriyani.webp" },
  { name: "Tehari", price: 200, img: "/images/biriyani/tehari.webp" },
  { name: "Fried Chicken Biriyani", price: 300, img: "/images/biriyani/fried-chicken-biriyani.webp" },
  { name: "BBQ Chicken Biriyani", price: 340, img: "/images/biriyani/bbq-chicken-biriyani.webp" },
  { name: "Mughlai Biriyani", price: 300, img: "/images/biriyani/mughlai-biriyani.webp" },
  { name: "Shahi Biriyani", price: 320, img: "/images/biriyani/shahi-biriyani.webp" },
  ],

  // Meal Items (10 Items)
  Meal: [
  { name: "Beef Curry with Rice", price: 220, img: "/images/meal/beef-curry-rice.webp" },
  { name: "Chicken Curry with Rice", price: 220, img: "/images/meal/chicken-curry-rice.webp" },
  { name: "Egg Curry Meal", price: 150, img: "/images/meal/egg-curry-meal.webp" },
  { name: "Fish Fry Meal", price: 210, img: "/images/meal/fish-fry-meal.webp" },
  { name: "Rui Fish Meal", price: 210, img: "/images/meal/rui-fish-meal.webp" },
  { name: "Mutton Curry Meal", price: 280, img: "/images/meal/mutton-curry-meal.webp" },
  { name: "Hilsha Fish Meal", price: 300, img: "/images/meal/hilsha-fish-meal.webp" },
  { name: "Beef Rezala Meal", price: 240, img: "/images/meal/beef-rezala-meal.webp" },
  { name: "Chicken Roast Meal", price: 220, img: "/images/meal/chicken-roast-meal.webp" },
  { name: "Chicken Korma Meal", price: 230, img: "/images/meal/chicken-korma-meal.webp" },
  ],

  // Fast Food Items (10 Items)
  "Fast-Food": [
  { name: "Chicken Burger", price: 150, img: "/images/fast-food/chicken-burger.webp" },
  { name: "Beef Burger", price: 170, img: "/images/fast-food/beef-burger.webp" },
  { name: "Chicken Nuggets", price: 120, img: "/images/fast-food/chicken-nuggets.webp" },
  { name: "Fish Fingers", price: 150, img: "/images/fast-food/fish-fingers.webp" },
  { name: "Shawarma Roll", price: 120, img: "/images/fast-food/shawarma-roll.webp" },
  { name: "Chicken Pizza", price: 350, img: "/images/fast-food/chicken-pizza.webp" },
  { name: "Pasta Red Sauce", price: 220, img: "/images/fast-food/pasta-red.webp" },
  { name: "Spaghetti", price: 240, img: "/images/fast-food/spaghetti.webp" },
  { name: "Chowmein", price: 150, img: "/images/fast-food/chowmein.webp" },
  { name: "Spring Roll", price: 100, img: "/images/fast-food/spring-roll.webp" },
],

// Chicken Items (10 Items)
  Chicken: [
  { name: "BBQ Chicken", price: 320, img: "/images/chicken/bbq-chicken.webp" },
  { name: "Chicken Wings", price: 180, img: "/images/chicken/chicken-wings.webp" },
  { name: "Tandoori Chicken", price: 350, img: "/images/chicken/tandoori-chicken.webp" },
  { name: "Grilled Chicken", price: 300, img: "/images/chicken/grilled-chicken.webp" },
  { name: "Chicken Leg Fry", price: 150, img: "/images/chicken/chicken-leg-fry.webp" },
  { name: "Chicken Curry", price: 200, img: "/images/chicken/chicken-curry.webp" },
  { name: "Fried Chicken", price: 200, img: "/images/chicken/fried-chicken.webp" },
  { name: "Chicken Drumsticks", price: 220, img: "/images/chicken/chicken-drumsticks.webp" },
  { name: "Chicken Chilli", price: 250, img: "/images/chicken/chicken-chilli.webp" },
  { name: "Chicken Tikka", price: 300, img: "/images/chicken/chicken-tikka.webp" },
  ],

  // Drinks (10 Items)
  Drinks: [
  { name: "Sprite", price: 40, img: "/images/drinks/sprite.webp" },
  { name: "Mountain Dew", price: 45, img: "/images/drinks/mountain-dew.webp" },
  { name: "Speed", price: 40, img: "/images/drinks/speed.webp" },
  { name: "Mojo", price: 35, img: "/images/drinks/mojo.webp" },
  { name: "Fanta", price: 35, img: "/images/drinks/fanta.webp" },
  { name: "Mango Juice", price: 50, img: "/images/drinks/mango-juice.webp" },
  { name: "Apple Juice", price: 60, img: "/images/drinks/apple-juice.webp" },
  { name: "Lemonade", price: 30, img: "/images/drinks/lemonade.webp" },
  { name: "Lassi", price: 100, img: "/images/drinks/lassi.webp" },
  { name: "Chocolate Shake", price: 140, img: "/images/drinks/chocolate-shake.webp" },
  ],

  Dessert: [
    { name: "Strawberry Ice Cream", price: 130, img: "/images/dessert/strawberry-ice-cream.webp" },
    { name: "Fruit Custard", price: 100, img: "/images/dessert/fruit-custard.webp" },
    { name: "Fruit Salad", price: 110, img: "/images/dessert/fruit-salad.webp" },
    { name: "Strawberry Pudding", price: 100, img: "/images/dessert/strawberry-pudding.webp" },
    { name: "Cheesecake", price: 160, img: "/images/dessert/cheesecake.webp" },
    { name: "Falooda", price: 120, img: "/images/dessert/falooda.webp" },
    { name: "Kheer", price: 90, img: "/images/dessert/kheer.webp" },
    { name: "Ice Cream Cup", price: 100, img: "/images/dessert/ice-cream-cup.webp" },
    { name: "Malai Kulfi", price: 100, img: "/images/dessert/malai-kulfi.webp" },
    { name: "Firni", price: 70, img: "/images/dessert/firni.webp" },
  ],

};
export default menuData;



