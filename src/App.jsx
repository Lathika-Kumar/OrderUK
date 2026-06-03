import React, { useState } from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import MenuControls from './components/MenuControls';
import Offers from './components/Offers';
import Menu from './components/Menu';
import InfoGrid from './components/InfoGrid';
import LocationMap from './components/LocationMap';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

function App() {

  const [searchQuery, setSearchQuery] =
    useState('');

  const [activeCategory, setActiveCategory] =
    useState('all');

  /* =========================
     MENU DATA
  ========================= */

  const MENU_DATA = [

    /* BURGERS */

    {
      id: "b1",
      category: "burgers",
      name: "Royal Cheese Burger",
      price: 12,
      desc: "Juicy double beef patty with cheddar cheese.",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
    },

    {
      id: "b2",
      category: "burgers",
      name: "Classic Beef Burger",
      price: 10,
      desc: "Classic grilled beef burger with lettuce.",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400"
    },

    {
      id: "b3",
      category: "burgers",
      name: "Spicy Chicken Burger",
      price: 11,
      desc: "Crispy spicy chicken burger.",
      img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400"
    },

    {
      id: "b4",
      category: "burgers",
      name: "Double Bacon Burger",
      price: 13,
      desc: "Loaded bacon burger with cheese.",
      img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400"
    },

    {
      id: "b5",
      category: "burgers",
      name: "BBQ Chicken Burger",
      price: 12,
      desc: "BBQ glazed crispy chicken burger.",
      img: "https://images.unsplash.com/photo-1615297928064-24977384d0da?w=400"
    },

    {
      id: "b6",
      category: "burgers",
      name: "Veggie Burger",
      price: 9,
      desc: "Fresh veggie burger with cheese.",
      img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400"
    },

    /* FRIES */

    {
      id: "f1",
      category: "fries",
      name: "Golden French Fries",
      price: 4,
      desc: "Classic crispy salted fries.",
      img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400"
    },

    {
      id: "f2",
      category: "fries",
      name: "Cheese Loaded Fries",
      price: 5,
      desc: "Fries topped with cheese sauce.",
      img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=400"
    },

    {
      id: "f3",
      category: "fries",
      name: "Peri Peri Fries",
      price: 6,
      desc: "Spicy peri peri crispy fries.",
      img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400"
    },

    {
      id: "f4",
      category: "fries",
      name: "Curly Fries",
      price: 5,
      desc: "Crispy curly seasoned fries.",
      img: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400"
    },

    {
      id: "f5",
      category: "fries",
      name: "Bacon Cheese Fries",
      price: 7,
      desc: "Cheese fries topped with bacon.",
      img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400"
    },

    {
      id: "f6",
      category: "fries",
      name: "Masala Fries",
      price: 5,
      desc: "Indian style spicy masala fries.",
      img: "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?w=400"
    },

    /* COLD DRINKS */

    {
      id: "d1",
      category: "cold-drinks",
      name: "Sparkling Cola",
      price: 3,
      desc: "Refreshing ice cold cola.",
      img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400"
    },

    {
      id: "d2",
      category: "cold-drinks",
      name: "Mango Smoothie",
      price: 5,
      desc: "Fresh tropical mango smoothie.",
      img: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400"
    },

    {
      id: "d3",
      category: "cold-drinks",
      name: "Vanilla Milkshake",
      price: 4,
      desc: "Classic vanilla milkshake.",
      img: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400"
    },

    {
      id: "d4",
      category: "cold-drinks",
      name: "Orange Juice",
      price: 4,
      desc: "Fresh chilled orange juice.",
      img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400"
    },

    {
      id: "d5",
      category: "cold-drinks",
      name: "Strawberry Shake",
      price: 5,
      desc: "Creamy strawberry milkshake.",
      img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400"
    },

    {
      id: "d6",
      category: "cold-drinks",
      name: "Lemon Iced Tea",
      price: 4,
      desc: "Fresh chilled lemon iced tea.",
      img: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=400"
    },

    /* SNACKS */

    {
      id: "s1",
      category: "snacks",
      name: "Chicken Nuggets",
      price: 6,
      desc: "Crispy chicken nuggets with dip.",
      img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400"
    },

    {
      id: "s2",
      category: "snacks",
      name: "Onion Rings",
      price: 5,
      desc: "Golden crispy onion rings.",
      img: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400"
    },

    {
      id: "s3",
      category: "snacks",
      name: "Chicken Wings",
      price: 7,
      desc: "Spicy crispy chicken wings.",
      img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400"
    },

    {
      id: "s4",
      category: "snacks",
      name: "Mozzarella Sticks",
      price: 6,
      desc: "Cheesy mozzarella sticks.",
      img: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?w=400"
    },

    {
      id: "s5",
      category: "snacks",
      name: "Popcorn Chicken",
      price: 6,
      desc: "Crunchy popcorn chicken bites.",
      img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400"
    },

    {
      id: "s6",
      category: "snacks",
      name: "Garlic Bread",
      price: 4,
      desc: "Toasted garlic bread slices.",
      img: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400"
    },/* SALADS */

{
  id: "sa1",
  category: "salads",
  name: "Greek Salad",
  price: 8,
  desc: "Fresh greek salad with feta cheese.",
  img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400"
},

{
  id: "sa2",
  category: "salads",
  name: "Chicken Caesar Salad",
  price: 9,
  desc: "Classic caesar salad with chicken.",
  img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400"
},

{
  id: "sa3",
  category: "salads",
  name: "Veggie Salad",
  price: 7,
  desc: "Healthy mixed veggie salad.",
  img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400"
},

{
  id: "sa4",
  category: "salads",
  name: "Pasta Salad",
  price: 8,
  desc: "Creamy cold pasta salad.",
  img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400"
},

{
  id: "sa5",
  category: "salads",
  name: "Fruit Salad",
  price: 6,
  desc: "Fresh mixed fruit bowl.",
  img: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400"
},

{
  id: "sa6",
  category: "salads",
  name: "Avocado Salad",
  price: 9,
  desc: "Avocado salad with herbs.",
  img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"
},

/* HAPPY MEAL */

{
  id: "h1",
  category: "happy-meal",
  name: "Kids Burger Meal",
  price: 7,
  desc: "Mini burger meal for kids.",
  img: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400"
},

{
  id: "h2",
  category: "happy-meal",
  name: "Chicken Meal",
  price: 7,
  desc: "Kids chicken nuggets meal.",
  img: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?w=400"
},

{
  id: "h3",
  category: "happy-meal",
  name: "Fries Combo",
  price: 6,
  desc: "Kids fries combo meal.",
  img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400"
},

{
  id: "h4",
  category: "happy-meal",
  name: "Cheese Burger Meal",
  price: 7,
  desc: "Cheesy happy meal combo.",
  img: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=400"
},

{
  id: "h5",
  category: "happy-meal",
  name: "Wrap Meal",
  price: 8,
  desc: "Chicken wrap happy meal.",
  img: "https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=400"
},

{
  id: "h6",
  category: "happy-meal",
  name: "Toy Combo Meal",
  price: 8,
  desc: "Meal combo with surprise toy.",
  img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
},

/* DESSERTS */

{
  id: "de1",
  category: "desserts",
  name: "Chocolate Cake",
  price: 5,
  desc: "Rich chocolate layered cake.",
  img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
},

{
  id: "de2",
  category: "desserts",
  name: "Ice Cream Sundae",
  price: 4,
  desc: "Vanilla sundae with toppings.",
  img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400"
},

{
  id: "de3",
  category: "desserts",
  name: "Brownie",
  price: 4,
  desc: "Warm chocolate brownie.",
  img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400"
},

{
  id: "de4",
  category: "desserts",
  name: "Donuts",
  price: 3,
  desc: "Fresh glazed donuts.",
  img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400"
},

{
  id: "de5",
  category: "desserts",
  name: "Apple Pie",
  price: 5,
  desc: "Classic apple pie slice.",
  img: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=400"
},

{
  id: "de6",
  category: "desserts",
  name: "Cupcake",
  price: 4,
  desc: "Soft creamy cupcake.",
  img: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400"
},

/* HOT DRINKS */

{
  id: "hd1",
  category: "hot-drinks",
  name: "Cappuccino",
  price: 4,
  desc: "Fresh hot cappuccino.",
  img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400"
},

{
  id: "hd2",
  category: "hot-drinks",
  name: "Latte",
  price: 4,
  desc: "Creamy cafe latte.",
  img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400"
},

{
  id: "hd3",
  category: "hot-drinks",
  name: "Hot Chocolate",
  price: 5,
  desc: "Rich hot chocolate drink.",
  img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400"
},

{
  id: "hd4",
  category: "hot-drinks",
  name: "Espresso",
  price: 3,
  desc: "Strong espresso coffee.",
  img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400"
},

{
  id: "hd5",
  category: "hot-drinks",
  name: "Green Tea",
  price: 3,
  desc: "Refreshing green tea.",
  img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400"
},

{
  id: "hd6",
  category: "hot-drinks",
  name: "Black Coffee",
  price: 3,
  desc: "Classic black coffee.",
  img: "https://images.unsplash.com/photo-1494314671902-399b18174975?w=400"
},

/* SAUCES */

{
  id: "so1",
  category: "sauces",
  name: "Tomato Ketchup",
  price: 1,
  desc: "Classic tomato ketchup.",
  img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"
},

{
  id: "so2",
  category: "sauces",
  name: "Cheese Dip",
  price: 2,
  desc: "Creamy cheese dipping sauce.",
  img: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=400"
},

{
  id: "so3",
  category: "sauces",
  name: "BBQ Sauce",
  price: 2,
  desc: "Smoky barbecue sauce.",
  img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400"
},

{
  id: "so4",
  category: "sauces",
  name: "Garlic Mayo",
  price: 2,
  desc: "Creamy garlic mayonnaise.",
  img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400"
},

{
  id: "so5",
  category: "sauces",
  name: "Chilli Sauce",
  price: 2,
  desc: "Hot spicy chilli sauce.",
  img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400"
},

{
  id: "so6",
  category: "sauces",
  name: "Mustard Sauce",
  price: 2,
 desc: "Tangy mustard sauce.",
  img: "https://images.unsplash.com/photo-1601050690117-94f5f6fa2f46?w=400"
},

/* ORBIT */

{
  id: "o1",
  category: "orbit",
  name: "Orbit Mint Gum",
  price: 2,
  desc: "Fresh mint chewing gum.",
  img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400"
},

{
  id: "o2",
  category: "orbit",
  name: "Orbit Strawberry",
  price: 2,
  desc: "Strawberry flavored gum.",
  img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400"
},

{
  id: "o3",
  category: "orbit",
  name: "Orbit Lemon",
  price: 2,
  desc: "Lemon flavored chewing gum.",
  img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400"
},

{
  id: "o4",
  category: "orbit",
  name: "Orbit Watermelon",
  price: 2,
  desc: "Watermelon mint gum.",
  img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400"
},

{
  id: "o5",
  category: "orbit",
  name: "Orbit Bubble Mint",
  price: 2,
  desc: "Bubble mint chewing gum.",
  img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400"
},

{
  id: "o6",
  category: "orbit",
  name: "Orbit Spearmint",
  price: 2,
  desc: "Cool spearmint gum.",
  img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400"
}

  ];

  /* FILTER */

  const filteredMenu = MENU_DATA.filter((item)=>{

    const matchesSearch =
      item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === 'all'
        ? true
        : item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (

    <div className="app-wrapper page-container">

      <Header />

      <Hero />

      {/* SEARCH */}

      <div className="container menu-header-row">

        <h3 className="menu-header-title">
          All Offers from McDonald's East London
        </h3>

        <div className="search-box">

          <i className="fa-solid fa-magnifying-glass"></i>

          <input
            type="text"
            className="search-input"
            placeholder="Search from menu..."
            value={searchQuery}
            onChange={(e)=>
              setSearchQuery(e.target.value)
            }
          />

        </div>

      </div>

      {/* CONTROLS */}

      <MenuControls
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <Offers />

      {/* MENU */}

      <Menu items={filteredMenu} />

      <InfoGrid />

      <LocationMap />

      <Reviews />

      <Footer />

    </div>
  );
}

export default App;