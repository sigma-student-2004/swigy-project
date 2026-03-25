import cake from "../assets/images/cake.png";
import shoppingcake1 from '../assets/images/shoppingcake1.png'
import khichdi from "../assets/images/khichdi.png";
import pizza from "../assets/images/pizza2.png";
import burger from "../assets/images/burger.png";
import icecream from "../assets/images/icecream1.png";
import rice from "../assets/images/rice.png";

const itemsDetails = [
  {
    title: "Cake",
    img: shoppingcake1,
    items: [
      {
        id: 1,
        name: "Chocolate Cake",
        price: 250,
        img: shoppingcake1,
        description: "Rich chocolate layered cake with creamy frosting",
        rating: 4.5,
        totalReviews: 120,
        weight: "500g",
        type: "Eggless",
        deliveryTime: "30 mins",
        isAvailable: true
      },
      {
        id: 2,
        name: "Vanilla Cake",
        price: 220,
        img: cake,
        description: "Soft vanilla sponge cake",
        rating: 4.3,
        totalReviews: 95,
        weight: "500g",
        type: "Egg",
        deliveryTime: "25 mins",
        isAvailable: true
      },
      {
        id: 3,
        name: "Red Velvet Cake",
        price: 300,
        img: cake,
        description: "Classic red velvet with cream cheese frosting",
        rating: 4.7,
        totalReviews: 140,
        weight: "1kg",
        type: "Eggless",
        deliveryTime: "35 mins",
        isAvailable: true
      },
      {
        id: 4,
        name: "Black Forest Cake",
        price: 280,
        img: cake,
        description: "Chocolate sponge with cherries and whipped cream",
        rating: 4.6,
        totalReviews: 160,
        weight: "1kg",
        type: "Egg",
        deliveryTime: "30 mins",
        isAvailable: true
      }
    ]
  },

  {
    title: "Khichdi",
    img: khichdi,
    items: [
      {
        id: 1,
        name: "Moong Dal Khichdi",
        price: 120,
        img: khichdi,
        description: "Healthy moong dal and rice mix",
        rating: 4.2,
        totalReviews: 80,
        deliveryTime: "20 mins",
        isAvailable: true
      },
      {
        id: 2,
        name: "Masala Khichdi",
        price: 140,
        img: khichdi,
        description: "Spicy masala khichdi",
        rating: 4.4,
        totalReviews: 90,
        deliveryTime: "25 mins",
        isAvailable: true
      },
      {
        id: 3,
        name: "Vegetable Khichdi",
        price: 150,
        img: khichdi,
        description: "Loaded with fresh vegetables",
        rating: 4.5,
        totalReviews: 110,
        deliveryTime: "25 mins",
        isAvailable: true
      },
      {
        id: 4,
        name: "Palak Khichdi",
        price: 160,
        img: khichdi,
        description: "Spinach flavored healthy khichdi",
        rating: 4.3,
        totalReviews: 75,
        deliveryTime: "20 mins",
        isAvailable: true
      }
    ]
  },

  {
    title: "Pizza",
    img: pizza,
    items: [
      {
        id: 1,
        name: "Margherita",
        price: 199,
        img: pizza,
        description: "Classic cheese and tomato pizza",
        rating: 4.4,
        totalReviews: 200,
        deliveryTime: "30 mins",
        isAvailable: true
      },
      {
        id: 2,
        name: "Farmhouse",
        price: 249,
        img: pizza,
        description: "Loaded with fresh veggies",
        rating: 4.6,
        totalReviews: 220,
        deliveryTime: "35 mins",
        isAvailable: true
      },
      {
        id: 3,
        name: "Peppy Paneer",
        price: 279,
        img: pizza,
        description: "Paneer cubes with spicy topping",
        rating: 4.7,
        totalReviews: 250,
        deliveryTime: "30 mins",
        isAvailable: true
      },
      {
        id: 4,
        name: "Veg Extravaganza",
        price: 299,
        img: pizza,
        description: "Extra loaded veggie pizza",
        rating: 4.8,
        totalReviews: 300,
        deliveryTime: "40 mins",
        isAvailable: true
      }
    ]
  },

  {
    title: "Burger",
    img: burger,
    items: [
      {
        id: 1,
        name: "Veg Burger",
        price: 99,
        img: burger,
        description: "Crispy veg patty burger",
        rating: 4.2,
        totalReviews: 150,
        deliveryTime: "20 mins",
        isAvailable: true
      },
      {
        id: 2,
        name: "Cheese Burger",
        price: 129,
        img: burger,
        description: "Loaded with cheese slice",
        rating: 4.4,
        totalReviews: 180,
        deliveryTime: "25 mins",
        isAvailable: true
      },
      {
        id: 3,
        name: "Paneer Burger",
        price: 149,
        img: burger,
        description: "Paneer patty with spicy sauce",
        rating: 4.5,
        totalReviews: 210,
        deliveryTime: "25 mins",
        isAvailable: true
      },
      {
        id: 4,
        name: "Aloo Tikki Burger",
        price: 89,
        img: burger,
        description: "Classic aloo tikki style burger",
        rating: 4.1,
        totalReviews: 130,
        deliveryTime: "20 mins",
        isAvailable: true
      }
    ]
  },

  {
    title: "Ice Cream",
    img: icecream,
    items: [
      {
        id: 1,
        name: "Vanilla Scoop",
        price: 60,
        img: icecream,
        description: "Classic vanilla scoop",
        rating: 4.3,
        totalReviews: 90,
        deliveryTime: "15 mins",
        isAvailable: true
      },
      {
        id: 2,
        name: "Chocolate Scoop",
        price: 70,
        img: icecream,
        description: "Rich chocolate flavor",
        rating: 4.4,
        totalReviews: 100,
        deliveryTime: "15 mins",
        isAvailable: true
      },
      {
        id: 3,
        name: "Strawberry Scoop",
        price: 65,
        img: icecream,
        description: "Fresh strawberry taste",
        rating: 4.2,
        totalReviews: 85,
        deliveryTime: "15 mins",
        isAvailable: true
      },
      {
        id: 4,
        name: "Butterscotch Scoop",
        price: 75,
        img: icecream,
        description: "Crunchy butterscotch delight",
        rating: 4.5,
        totalReviews: 120,
        deliveryTime: "15 mins",
        isAvailable: true
      }
    ]
  },

  {
    title: "Rice",
    img: rice,
    items: [
      {
        id: 1,
        name: "Plain Rice",
        price: 80,
        img: rice,
        description: "Steamed white rice",
        rating: 4.0,
        totalReviews: 60,
        deliveryTime: "15 mins",
        isAvailable: true
      },
      {
        id: 2,
        name: "Jeera Rice",
        price: 110,
        img: rice,
        description: "Rice tempered with cumin seeds",
        rating: 4.3,
        totalReviews: 95,
        deliveryTime: "20 mins",
        isAvailable: true
      },
      {
        id: 3,
        name: "Veg Fried Rice",
        price: 150,
        img: rice,
        description: "Chinese style vegetable fried rice",
        rating: 4.6,
        totalReviews: 140,
        deliveryTime: "25 mins",
        isAvailable: true
      }
    ]
  }
];

export default itemsDetails;