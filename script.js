const baseIngredients = [
  "4 cups heavy cream",
  "2 cups whole milk",
  "1 1/2 cups sugar",
  "1/4 teaspoon salt"
];

const steps = [
  "Mix all base ingredients until smooth.",
  "Stir in flavor additions.",
  "Pour into ice cream maker.",
  "Churn 20–25 minutes.",
  "Freeze until firm."
];

const recipesData = [
  { name: "Vanilla", extras: ["2 tablespoons vanilla extract"] },
  { name: "French Vanilla", extras: ["3 egg yolks", "2 tablespoons vanilla extract"] },
  { name: "Chocolate", extras: ["1 cup cocoa powder"] },
  { name: "Strawberry", extras: ["2 cups crushed strawberries"] },
  { name: "Cookies and Cream", extras: ["2 cups crushed Oreos"] },
  { name: "Mint Chocolate Chip", extras: ["2 teaspoons mint extract", "1 cup chocolate chips"] },
  { name: "Chocolate Chip Cookie Dough", extras: ["1 1/2 cups cookie dough chunks"] },
  { name: "Butter Pecan", extras: ["1 cup toasted pecans", "3 tablespoons butter"] },
  { name: "Neapolitan", extras: ["Divide base into 3 parts: vanilla, chocolate, strawberry"] },
  { name: "Rocky Road", extras: ["1 cup mini marshmallows", "1 cup chopped almonds", "1/2 cup chocolate chunks"] },
  { name: "Coffee", extras: ["3 tablespoons instant coffee"] },
  { name: "Peanut Butter", extras: ["1 cup peanut butter"] },
  { name: "Peanut Butter Cup", extras: ["3/4 cup peanut butter", "1 cup chopped peanut butter cups"] },
  { name: "Caramel", extras: ["1 cup caramel sauce"] },
  { name: "Salted Caramel", extras: ["1 cup caramel sauce", "1 teaspoon sea salt"] },
  { name: "Chocolate Chip", extras: ["1 1/2 cups chocolate chips"] },
  { name: "Moose Tracks", extras: ["1 cup peanut butter cups", "1 cup fudge swirl"] },
  { name: "Birthday Cake", extras: ["1 cup cake pieces", "1/2 cup rainbow sprinkles"] },
  { name: "Cake Batter", extras: ["1/2 cup boxed cake mix"] },
  { name: "Pistachio", extras: ["1 cup chopped pistachios"] },
  { name: "Brownie", extras: ["1 1/2 cups brownie chunks"] },
  { name: "Chocolate Fudge Brownie", extras: ["1 cup brownie chunks", "1/2 cup fudge swirl"] },
  { name: "Mango", extras: ["2 cups mango purée"] },
  { name: "Banana", extras: ["2 mashed bananas"] },
  { name: "Cherry", extras: ["1 1/2 cups chopped cherries"] },
  { name: "Black Cherry", extras: ["1 1/2 cups black cherries"] },
  { name: "Butterscotch", extras: ["1 cup butterscotch sauce"] },
  { name: "Rum Raisin", extras: ["1 cup raisins", "2 tablespoons rum"] },
  { name: "Coconut", extras: ["1 1/2 cups shredded coconut"] },
  { name: "Orange Sherbet", extras: ["2 cups orange juice concentrate"] },
  { name: "Dulce de Leche", extras: ["1 cup dulce de leche"] },
  { name: "Mint Chocolate Cookie", extras: ["2 teaspoons mint extract", "1 cup crushed chocolate cookies"] },
  { name: "Chunky Monkey", extras: ["2 bananas", "1 cup chocolate chunks", "1/2 cup walnuts"] },
  { name: "Black Raspberry Chocolate Chip", extras: ["2 cups black raspberry purée", "1 cup chocolate chips"] },
  { name: "Green Tea", extras: ["3 tablespoons matcha powder"] },
  { name: "Matcha", extras: ["3 tablespoons matcha powder"] },
  { name: "Toffee", extras: ["1 cup crushed toffee"] },
  { name: "Key Lime Pie", extras: ["1/2 cup key lime juice", "1 cup graham cracker crumbs"] },
  { name: "Cinnamon & Oatmeal Raisin Cookies", extras: ["1 teaspoon cinnamon", "1 cup oatmeal raisin cookies"] },
  { name: "Everything but The...", extras: ["Chocolate chunks, caramel, cookies, nuts"] },
  { name: "Phish Food", extras: ["1 cup marshmallow swirl", "1 cup caramel swirl", "1 cup fudge fish"] },
  { name: "Vanilla Swiss Almond", extras: ["1 cup Swiss chocolate pieces", "1 cup almonds"] },
  { name: "Lemon & Blueberries Parfait", extras: ["1/2 cup lemon juice", "1 1/2 cups blueberries"] },
  { name: "Gooey Butter Cake", extras: ["1 1/2 cups butter cake chunks"] },
  { name: "Cherry Garcia", extras: ["1 1/2 cups cherries", "1 cup chocolate chunks"] },
  { name: "Earl Grey Tea", extras: ["3 Earl Grey tea bags (steeped in milk)"] },
  { name: "Cotton Candy", extras: ["1 teaspoon cotton candy extract"] },
  { name: "Blackberry", extras: ["2 cups blackberry purée"] },
  { name: "Caramel Praline", extras: ["1 cup caramel sauce", "1 cup praline pecans"] },
  { name: "Coconut Pineapple", extras: ["1 cup pineapple chunks", "1 cup coconut"] },
  { name: "Red Velvet Cheesecake", extras: ["1 cup red velvet cake", "1 cup cheesecake pieces"] },
  { name: "Ube", extras: ["1 1/2 cups ube halaya"] },
  { name: "Macapuno Ube", extras: ["1 cup ube halaya", "1 cup macapuno"] },
  { name: "Peanut Brittle", extras: ["1 1/2 cups crushed peanut brittle"] },
  { name: "Eggnog", extras: ["1 teaspoon nutmeg", "3 egg yolks"] },
  { name: "Blue Moon", extras: ["Blue Moon flavoring"] },
  { name: "Honeycomb", extras: ["1 cup honeycomb toffee"] },
  { name: "Hokey Pokey", extras: ["1 cup honeycomb candy"] },

  /* 🍪 BONUS */
  { name: "Cookie Monster", extras: ["2 cups crushed Oreos", "1 cup chocolate chip cookies", "1/2 cup chocolate chips"] }
];

const list = document.getElementById("recipeList");
const recipesDiv = document.getElementById("recipes");

/* BUILD UI */
recipesData.forEach(r => {
  const id = r.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const btn = document.createElement("button");
  btn.textContent = r.name;
  btn.onclick = () => document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  list.appendChild(btn);

  const card = document.createElement("div");
  card.className = "recipe";
  card.id = id;

  card.innerHTML = `
    <h2>${r.name} Ice Cream (2 Quarts)</h2>
    <h4>Ingredients</h4>
    <ul>
      ${baseIngredients.map(i => `<li>${i}</li>`).join("")}
      ${r.extras.map(e => `<li>${e}</li>`).join("")}
    </ul>
    <h4>Steps</h4>
    <ol>
      ${steps.map(s => `<li>${s}</li>`).join("")}
    </ol>
  `;

  recipesDiv.appendChild(card);
});

/* SMART PARTIAL SEARCH */
function handleSearch(e) {
  const value = e.target.value.toLowerCase();
  if (!value) return;

  const match = recipesData.find(r =>
    r.name.toLowerCase().includes(value)
  );

  if (match) {
    const id = match.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }
}
