import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Menu | Twin Trees Camillus - Original Syracuse Style Pizza",
  description:
    "Full menu for Twin Trees Camillus. Pizza, burgers, subs, salads, appetizers and more. 5% cash discount. 10% off orders over $150.",
};

type MenuItem = {
  name: string;
  prices: string;
  desc?: string;
};

type MenuSection = {
  title: string;
  emoji: string;
  note?: string;
  items: MenuItem[];
};

const menuData: MenuSection[] = [
  {
    title: "Appetizers",
    emoji: "🍟",
    items: [
      { name: "Garlic Knots", prices: "Small (3) $4.59 / Large (6) $7.59" },
      { name: "Garlic Bread", prices: "$5.29" },
      { name: "Garlic Bread with Cheese", prices: "$7.29" },
      {
        name: "Mozzarella Sticks",
        prices: "Small (6) $10.49 / Large (10) $16.49",
      },
      { name: "French Fries", prices: "Small $5.29 / Large $8.59" },
      {
        name: '"Bangin" Fries',
        prices: "Small $5.99 / Large $8.99",
        desc: "Tossed with a special blend of herbs and spices",
      },
      { name: "Garlic Fries", prices: "Small $5.99 / Large $8.99" },
      {
        name: "Poutine",
        prices: "$7.99 / $11.99",
        desc: "French fries smothered in gravy & mozzarella",
      },
      {
        name: "OG Loaded Fries",
        prices: "$7.99 / $11.99",
        desc: "Cheese wiz, bacon & ranch",
      },
      {
        name: "Loaded Tailgate Fries",
        prices: "$13.99",
        desc: "French fries piled high with choice of steak or chicken, peppers & onions, smothered in cheese wiz",
      },
      {
        name: "Eggplant Fries",
        prices: "$9.59",
        desc: "Served with side of house tomato sauce",
      },
      { name: "Onion Rings", prices: "$8.99" },
      { name: "Fried Mushrooms", prices: "$9.59" },
      { name: "Fried Ravioli", prices: "$10.49" },
      { name: "Meatballs (2)", prices: "$5.99" },
      { name: "Sausage (2)", prices: "$5.99" },
      { name: "Fried Meatballs with Ricotta", prices: "$10.99" },
      { name: "Utica Greens", prices: "$12.99" },
      { name: "Boom Boom Shrimp", prices: "$13.59" },
      {
        name: "Chicken Tenders",
        prices: "(6) $10.99 / (10) $15.99",
        desc: "Hand-breaded. Toss in sauce for $1",
      },
      {
        name: "Chicken Pastina Soup",
        prices: "Cup $3.59 / Bowl $5.29",
      },
    ],
  },
  {
    title: "Salads",
    emoji: "🥗",
    note: "Add Grilled Chicken: Small $2.29 / Large $3.99",
    items: [
      { name: "Antipasto", prices: "Small $7.59 / Large $13.99" },
      { name: "Antipasto Supreme", prices: "Small $9.29 / Large $16.59" },
      { name: "Chef Salad", prices: "Small $5.59 / Large $9.99" },
      { name: "Caesar Salad", prices: "Small $6.99 / Large $11.99" },
      { name: "Mixed Greens Salad", prices: "Small $6.59 / Large $11.99" },
      { name: "Iceberg Wedge", prices: "$10.57" },
      { name: "Crispy Chicken Salad", prices: "Small $8.99 / Large $15.99" },
      {
        name: "Tomato & Cucumber Salad",
        prices: "Small $3.99 / Large $5.99",
      },
    ],
  },
  {
    title: "Burgers",
    emoji: "🍔",
    note: "1/2 Lb USDA Prime Black Angus. All served with fries.",
    items: [
      { name: "Classic Cheeseburger", prices: "$13.99" },
      { name: "Bacon Cheeseburger", prices: "$14.99" },
      {
        name: "The Texan",
        prices: "$15.49",
        desc: "Bacon, bbq sauce, onion rings & cheddar",
      },
      {
        name: "Fork & Knife Burger",
        prices: "$14.99",
        desc: "Pickles & crispy fries smothered in cheese wiz",
      },
      {
        name: "Jalapeno Cheddar Burger",
        prices: "$14.99",
        desc: "Topped with chipotle mayo",
      },
    ],
  },
  {
    title: "Sandwiches",
    emoji: "🥪",
    items: [
      {
        name: "The Syracuse",
        prices: "$10.99",
        desc: "Gianelli sausage with sauteed peppers and onions",
      },
      {
        name: "The Utica",
        prices: "$10.99",
        desc: "Hand-breaded or grilled chicken with Utica greens and provolone",
      },
      {
        name: "The Binghamton",
        prices: "$10.99",
        desc: "Chicken tenderloins in lemon and Italian herbs (chicken spiedie)",
      },
      {
        name: "Meatball",
        prices: "$9.99",
        desc: "Beef and pork meatballs in house tomato sauce with mozzarella",
      },
      {
        name: "Chicken Cutlet",
        prices: "$9.99",
        desc: "Hand-breaded with roasted red peppers, balsamic, basil, fresh mozz",
      },
      {
        name: "Chicken Parm",
        prices: "$10.99",
        desc: "Hand-breaded with house tomato sauce, mozzarella & parmesan",
      },
      {
        name: "Eggplant Parm",
        prices: "$9.99",
        desc: "Breaded eggplant fries with house tomato sauce, mozz & parm",
      },
      {
        name: "Fried Haddock",
        prices: "$8.59",
        desc: "With tartar sauce and coleslaw",
      },
      {
        name: "The Shrimp Po' Boy",
        prices: "$11.99",
        desc: "Battered fried shrimp, lettuce, tomato, pickles, chipotle mayo",
      },
    ],
  },
  {
    title: "Chicken Sandwiches",
    emoji: "🍗",
    note: "Served on brioche or everything roll with fries.",
    items: [
      { name: "Classic", prices: "$8.99" },
      { name: "The Texan", prices: "$10.99" },
      {
        name: "The Midwesterner",
        prices: "$10.99",
        desc: "Chicken, bacon & ranch",
      },
      {
        name: "The Buffalo",
        prices: "$9.99",
        desc: "Fried chicken in buffalo sauce with bleu cheese",
      },
      {
        name: "The Rochester",
        prices: "$9.99",
        desc: "Fried chicken in Country Sweet sauce",
      },
    ],
  },
  {
    title: "Philly Subs",
    emoji: "🥖",
    items: [
      {
        name: "The OG Philly",
        prices: "$11.99",
        desc: "Ribeye steak, peppers, onions, choice of cheese",
      },
      {
        name: "The Pizza Philly",
        prices: "$13.99",
        desc: "Steak or chicken with marinara, mozz, parm, crispy pepperoni",
      },
      {
        name: "Steak & Egg",
        prices: "$13.99",
        desc: "Ribeye steak, scrambled egg & American cheese",
      },
      {
        name: "The Steakhouse Sub",
        prices: "$12.99",
        desc: "Ribeye steak, chopped fries, cheese wiz",
      },
      {
        name: '"The Boss"',
        prices: "$12.57",
        desc: "Everything brioche, ribeye, raw onion, cherry peppers, cheese wiz",
      },
    ],
  },
];

function MenuCategory({ section }: { section: MenuSection }) {
  return (
    <div className="mb-14">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">{section.emoji}</span>
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-cream">
          {section.title}
        </h2>
      </div>
      {section.note && (
        <p className="text-gold/80 text-sm italic mb-5 pl-1">
          {section.note}
        </p>
      )}
      <div className="space-y-1">
        {section.items.map((item) => (
          <div
            key={item.name}
            className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 py-3 px-4 rounded-lg hover:bg-brown-medium/30 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <span className="text-cream font-bold group-hover:text-gold transition-colors">
                {item.name}
              </span>
              {item.desc && (
                <span className="block sm:inline sm:ml-2 text-cream-muted/60 text-sm">
                  — {item.desc}
                </span>
              )}
            </div>
            <span className="text-gold font-bold text-sm whitespace-nowrap shrink-0">
              {item.prices}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PizzaSection() {
  return (
    <div className="mb-14">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">🍕</span>
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-cream">
          Pizza
        </h2>
      </div>

      {/* Pizza Sizes */}
      <div className="mb-8">
        <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-cream mb-4">
          Build Your Own
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {[
            { size: '8" Mini', price: "$9.59" },
            { size: '12" Small', price: "$14.99" },
            { size: '16" Large', price: "$17.29" },
            { size: '18" State Fair', price: "$20.59" },
            { size: '9" GF / Cauliflower', price: "$13.99" },
          ].map((p) => (
            <div
              key={p.size}
              className="bg-brown-medium/40 border border-red-deep/20 rounded-xl p-4 text-center"
            >
              <p className="text-cream font-bold text-sm mb-1">{p.size}</p>
              <p className="text-gold font-bold text-lg">{p.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Regular Toppings */}
      <div className="mb-6 bg-brown-dark border border-red-deep/20 rounded-xl p-5">
        <h4 className="text-cream font-bold mb-2">Regular Toppings</h4>
        <div className="text-gold text-sm font-bold mb-3">
          Mini $1.59 / Small $2.29 / Large $3.09 / State Fair $4.29 / GF $1.99
        </div>
        <p className="text-cream-muted/70 text-sm leading-relaxed">
          Pepperoni, Cup n Char Pepperoni, Sausage, Meatballs, Ham, Bacon,
          Ricotta, Onions, Olives, Green &amp; Red Peppers, Banana Peppers,
          Cherry Peppers, Roasted Peppers, Mushrooms, Broccoli, Fresh Tomatoes,
          Spinach, Pineapple, Anchovies, Jalapeno, Fresh Basil, Fresh Garlic
        </p>
      </div>

      {/* Premium Toppings */}
      <div className="mb-6 bg-brown-dark border border-red-deep/20 rounded-xl p-5">
        <h4 className="text-cream font-bold mb-2">Premium Toppings</h4>
        <div className="text-gold text-sm font-bold mb-3">
          Mini $1.99 / Small $2.99 / Large $3.79 / State Fair $4.79 / GF $2.59
        </div>
        <p className="text-cream-muted/70 text-sm leading-relaxed">
          Steak, Chicken, Eggplant, Fresh Mozzarella, Extra Cheese
        </p>
      </div>

      {/* Extras */}
      <div className="mb-8 bg-brown-dark border border-red-deep/20 rounded-xl p-5">
        <h4 className="text-cream font-bold mb-3">Extras</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          {[
            { name: "Tomato & Garlic Sauce Mix", price: "$1.29" },
            { name: "Garlic Pecorino Crust", price: "$3.59" },
            { name: "Pink Alfredo Base", price: "$2.29" },
            { name: "Pesto Base", price: "$2.29" },
            { name: "Ranch Drizzle", price: "$1.29" },
            { name: "Mike's Hot Honey", price: "$1.79" },
            { name: "Extra Sauce", price: "$1.29" },
          ].map((extra) => (
            <div
              key={extra.name}
              className="flex justify-between py-1.5 px-2 rounded hover:bg-brown-medium/30 transition-colors"
            >
              <span className="text-cream-muted/80">{extra.name}</span>
              <span className="text-gold font-bold ml-4">{extra.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Specialty Pizzas */}
      <div>
        <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-cream mb-2">
          Specialty Pizzas
        </h3>
        <p className="text-gold/80 text-sm italic mb-5">
          12&quot; Small $20.59 / 16&quot; Large $24.59 / 18&quot; XL State Fair
          $30.59
        </p>
        <div className="space-y-1">
          {[
            {
              name: "Margherita",
              desc: "Fresh mozzarella, Roma tomatoes & fresh basil",
            },
            {
              name: "Gourmet",
              desc: "Garlic, broccoli, mushrooms, roasted red peppers with mozz and cheddar",
            },
            {
              name: "Spinach Pie",
              desc: "Fresh spinach, Roma tomatoes, ricotta and garlic",
            },
            {
              name: "Hawai'I Oughta...",
              desc: "Ham, pineapple, bacon, mozz and cheddar",
            },
            { name: "Holy Pepperoni", desc: "A pepperoni lover's dream" },
          ].map((pizza) => (
            <div
              key={pizza.name}
              className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 py-3 px-4 rounded-lg hover:bg-brown-medium/30 transition-colors"
            >
              <span className="text-cream font-bold group-hover:text-gold transition-colors">
                {pizza.name}
              </span>
              <span className="text-cream-muted/60 text-sm">
                — {pizza.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SidesAddOns() {
  return (
    <div className="mb-14">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">➕</span>
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-cream">
          Sides &amp; Add-Ons
        </h2>
      </div>
      <div className="bg-brown-dark border border-red-deep/20 rounded-xl p-5">
        <p className="text-cream-muted/70 text-sm italic mb-4">
          Add to any sandwich or entree:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          {[
            { name: "Add Cheese to Any Sandwich", price: "$1.29" },
            { name: "Side of Fries", price: "$2.09" },
            { name: "Onion Rings", price: "$2.59" },
            { name: "Side Salad", price: "$2.59" },
            { name: "Eggplant Fries", price: "$2.59" },
            { name: "Seasonal Veggie", price: "$2.59" },
            { name: "Cup of Soup", price: "$2.29" },
            { name: "Bowl of Soup", price: "$3.99" },
          ].map((side) => (
            <div
              key={side.name}
              className="flex justify-between py-1.5 px-2 rounded hover:bg-brown-medium/30 transition-colors"
            >
              <span className="text-cream-muted/80">{side.name}</span>
              <span className="text-gold font-bold ml-4">{side.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <>
      <Header />
      <main className="bg-background min-h-screen">
        {/* Menu Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brown-dark via-red-deep/60 to-brown-dark" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
            <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-cream mb-3">
              Our Menu
            </h1>
            <p className="text-cream-muted/80 text-lg max-w-xl mx-auto mb-6">
              Original Syracuse Style pizza and so much more. Something for
              everyone.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://www.ttpizzacamillus.com/services-2"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-brand hover:bg-red-light text-cream font-bold py-3 px-8 rounded-full transition-all text-sm uppercase tracking-wider"
              >
                Order Online
              </a>
              <a
                href="tel:315-530-1947"
                className="border-2 border-cream/30 hover:border-gold text-cream hover:text-gold font-bold py-3 px-8 rounded-full transition-all text-sm uppercase tracking-wider"
              >
                Call to Order
              </a>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        </section>

        {/* Discount banners */}
        <div className="bg-brown-dark border-b border-red-deep/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
            <span className="bg-gold/10 border border-gold/20 text-gold px-4 py-1.5 rounded-full font-bold">
              5% Cash Discount on All Orders
            </span>
            <span className="bg-gold/10 border border-gold/20 text-gold px-4 py-1.5 rounded-full font-bold">
              10% Off Orders of $150+
            </span>
          </div>
        </div>

        {/* Quick nav */}
        <div className="sticky top-16 sm:top-20 z-40 bg-brown-dark/95 backdrop-blur-sm border-b border-red-deep/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto">
            <div className="flex gap-3 min-w-max">
              {[
                { label: "Appetizers", id: "appetizers" },
                { label: "Salads", id: "salads" },
                { label: "Burgers", id: "burgers" },
                { label: "Sandwiches", id: "sandwiches" },
                { label: "Chicken", id: "chicken-sandwiches" },
                { label: "Philly Subs", id: "philly-subs" },
                { label: "Pizza", id: "pizza" },
                { label: "Sides", id: "sides" },
              ].map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="text-cream-muted/70 hover:text-gold text-xs sm:text-sm font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-red-deep/20 hover:border-gold/30 transition-all whitespace-nowrap"
                >
                  {cat.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Menu content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {menuData.map((section) => (
            <div
              key={section.title}
              id={section.title.toLowerCase().replace(/\s+/g, "-")}
              className="scroll-mt-36"
            >
              <MenuCategory section={section} />
            </div>
          ))}

          <div id="pizza" className="scroll-mt-36">
            <PizzaSection />
          </div>

          <div id="sides" className="scroll-mt-36">
            <SidesAddOns />
          </div>
        </div>

        {/* Bottom CTA */}
        <section className="bg-brown-dark py-12 border-t border-red-deep/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-cream mb-4">
              Ready to Order?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://www.ttpizzacamillus.com/services-2"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-brand hover:bg-red-light text-cream font-bold py-3 px-8 rounded-full transition-all text-sm uppercase tracking-wider"
              >
                Order Online
              </a>
              <a
                href="tel:315-530-1947"
                className="border-2 border-cream/30 hover:border-gold text-cream hover:text-gold font-bold py-3 px-8 rounded-full transition-all text-sm uppercase tracking-wider"
              >
                Call (315) 530-1947
              </a>
            </div>
            <p className="text-cream-muted/50 text-sm mt-4">
              Delivery ~45 min &bull; Pickup ~25-30 min &bull; Curbside
              available
            </p>
            <div className="mt-6">
              <Link
                href="/"
                className="text-gold hover:text-gold-light transition-colors text-sm font-medium"
              >
                &larr; Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
