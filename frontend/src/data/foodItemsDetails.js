import cake from "../assets/images/cake.png";
import khichdi from "../assets/images/khichdi.png";
import pizza from "../assets/images/pizza2.png";
import burger from "../assets/images/burger.png";
import icecream from "../assets/images/icecream1.png";
import rice from "../assets/images/rice.png";

const foodItemsDetails = [
  {
    title: "Cake",
    img: cake,
    items: [
      { id: 1, name: "Chocolate Cake", price: 250, img: cake },
      { id: 2, name: "Vanilla Cake", price: 220, img: cake },
      { id: 3, name: "Red Velvet Cake", price: 300, img: cake },
      { id: 4, name: "Black Forest Cake", price: 280, img: cake },
      { id: 5, name: "Pineapple Cake", price: 230, img: cake },
      { id: 6, name: "Butterscotch Cake", price: 260, img: cake },
      { id: 7, name: "Strawberry Cake", price: 270, img: cake },
      { id: 8, name: "Fruit Cake", price: 290, img: cake },
      { id: 9, name: "Coffee Cake", price: 240, img: cake },
      { id: 10, name: "Caramel Cake", price: 275, img: cake },
    ],
  },

  {
    title: "Khichdi",
    img: khichdi,
    items: [
      { id: 1, name: "Moong Dal Khichdi", price: 120, img: khichdi },
      { id: 2, name: "Masala Khichdi", price: 140, img: khichdi },
      { id: 3, name: "Vegetable Khichdi", price: 150, img: khichdi },
      { id: 4, name: "Palak Khichdi", price: 160, img: khichdi },
      { id: 5, name: "Paneer Khichdi", price: 180, img: khichdi },
      { id: 6, name: "Gujarati Khichdi", price: 130, img: khichdi },
      { id: 7, name: "Tadka Khichdi", price: 155, img: khichdi },
      { id: 8, name: "Bajra Khichdi", price: 170, img: khichdi },
      { id: 9, name: "Oats Khichdi", price: 165, img: khichdi },
      { id: 10, name: "Dal Khichdi Combo", price: 190, img: khichdi },
    ],
  },

  {
    title: "Pizza",
    img: pizza,
    items: [
      { id: 1, name: "Margherita", price: 199, img: pizza },
      { id: 2, name: "Farmhouse", price: 249, img: pizza },
      { id: 3, name: "Peppy Paneer", price: 279, img: pizza },
      { id: 4, name: "Veg Extravaganza", price: 299, img: pizza },
      { id: 5, name: "Cheese Burst", price: 259, img: pizza },
      { id: 6, name: "Corn Pizza", price: 219, img: pizza },
      { id: 7, name: "Onion Capsicum", price: 229, img: pizza },
      { id: 8, name: "Mexican Green Wave", price: 289, img: pizza },
      { id: 9, name: "Tandoori Paneer", price: 309, img: pizza },
      { id: 10, name: "Paneer Makhani", price: 319, img: pizza },
    ],
  },

  {
    title: "Burger",
    img: burger,
    items: [
      { id: 1, name: "Veg Burger", price: 99, img: burger },
      { id: 2, name: "Cheese Burger", price: 129, img: burger },
      { id: 3, name: "Paneer Burger", price: 149, img: burger },
      { id: 4, name: "Aloo Tikki Burger", price: 89, img: burger },
      { id: 5, name: "Double Patty Burger", price: 169, img: burger },
      { id: 6, name: "Spicy Burger", price: 119, img: burger },
      { id: 7, name: "Corn Burger", price: 109, img: burger },
      { id: 8, name: "Mexican Burger", price: 159, img: burger },
      { id: 9, name: "BBQ Burger", price: 179, img: burger },
      { id: 10, name: "Maharaja Burger", price: 199, img: burger },
    ],
  },

  {
    title: "Ice Cream",
    img: icecream,
    items: [
      { id: 1, name: "Vanilla Scoop", price: 60, img: icecream },
      { id: 2, name: "Chocolate Scoop", price: 70, img: icecream },
      { id: 3, name: "Strawberry Scoop", price: 65, img: icecream },
      { id: 4, name: "Butterscotch Scoop", price: 75, img: icecream },
      { id: 5, name: "Black Currant", price: 80, img: icecream },
      { id: 6, name: "Mango Delight", price: 85, img: icecream },
      { id: 7, name: "Chocolate Chip", price: 90, img: icecream },
      { id: 8, name: "Kesar Pista", price: 95, img: icecream },
      { id: 9, name: "Oreo Ice Cream", price: 100, img: icecream },
      { id: 10, name: "Family Pack Vanilla", price: 250, img: icecream },
    ],
  },

  {
    title: "Rice",
    img: rice,
    items: [
      { id: 1, name: "Plain Rice", price: 80, img: rice },
      { id: 2, name: "Jeera Rice", price: 110, img: rice },
      { id: 3, name: "Veg Fried Rice", price: 150, img: rice },
      { id: 4, name: "Paneer Fried Rice", price: 170, img: rice },
      { id: 5, name: "Schezwan Rice", price: 160, img: rice },
      { id: 6, name: "Lemon Rice", price: 130, img: rice },
      { id: 7, name: "Curd Rice", price: 120, img: rice },
      { id: 8, name: "Biryani Rice", price: 180, img: rice },
      { id: 9, name: "Tomato Rice", price: 140, img: rice },
      { id: 10, name: "Hyderabadi Biryani", price: 220, img: rice },
    ],
  },
];

export default foodItemsDetails;