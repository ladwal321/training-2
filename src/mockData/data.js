

export const NavbarMenu = [
  { id: 1, title: "Home", link: "#home", scroll: true },
  { id: 2, title: "Programs", link: "#programs", scroll: true },
  { id: 3, title: "Equipments", link: "#equipments", scroll: true },
  { id: 4, title: "Testimonials", link: "#testimonials",scroll: true },
  { id: 5, title: "Contact", link: "#contact", scroll: true },
];


// src/mockData/data.js
import YogaImg from "../assets/Yoga.jpg"; 
import GymImg from "../assets/GYM.jpg"; 
import TrainerImg from "../assets/Trainer.jpg";
import ComboImg from "../assets/2.png";


// src/mockData/data.js
import TreadmillImg from "../assets/treadmill.png";
import StationaryBikeImg  from "../assets/Stationary-Bike.jpg";
import DumbbellImg   from "../assets/Dumbbell-Set.jpg";
import BarbellImg from "../assets/Barbell.jpg";
import YogaMatImg from "../assets/Yoga-Mat.jpg";
import BlocksStrapsImg from "../assets/Blocks & Straps.jpg";

import MedicineBallImg from "../assets/Medicine Ball.jpg";

export const EquipmentData = {
  "Cardio": [
    { id: 1, name: "Treadmill", description: "Indoor running machine", price: "₹25,000", image: TreadmillImg },
    { id: 2, name: "Stationary Bike", description: "Cycling indoors", price: "₹15,000", image: StationaryBikeImg },
  ],
  "Strength Training": [
    { id: 3, name: "Dumbbell Set", description: "Adjustable weights", price: "₹5,000", image: DumbbellImg },
    { id: 4, name: "Barbell", description: "For chest and arm workouts", price: "₹7,500", image: BarbellImg },
  ],
  "Yoga & Flexibility": [
    { id: 5, name: "Yoga Mat", description: "Non-slip mat", price: "₹500", image: YogaMatImg },
    { id: 6, name: "Blocks & Straps", description: "Helps with stretches", price: "₹300", image: BlocksStrapsImg },
  ],
  "Functional Training": [
    { id: 7, name: "Medicine Ball", description: "Core and strength exercises", price: "₹800", image: MedicineBallImg },
  ],
};



export const ProgramsData = {
  Yoga: [
    { id: 1, title: "Yoga Monthly Plan", price: "₹500/month", subscription: "Monthly", description: "Basic yoga plan for beginners. 3 sessions/week.", image: YogaImg, color: "#4CAF50" },
    { id: 2, title: "Yoga Quarterly Plan", price: "₹1400/3 months", subscription: "Quarterly", description: "Intermediate yoga plan. 3 sessions/week.", image: YogaImg, color: "#4CAF50" },
    { id: 3, title: "Yoga Yearly Plan", price: "₹5000/year", subscription: "Yearly", description: "Advanced yoga plan. 5 sessions/week.", image: YogaImg, color: "#4CAF50" },
  ],
  Gymnastics: [
    { id: 4, title: "Gym Monthly Plan", price: "₹600/month", subscription: "Monthly", description: "Starter plan for gymnastics. 3 sessions/week.", image: GymImg, color: "#FF5722" },
    { id: 5, title: "Gym Quarterly Plan", price: "₹1700/3 months", subscription: "Quarterly", description: "Intermediate plan. 4 sessions/week.", image: GymImg, color: "#FF5722" },
    { id: 6, title: "Gym Yearly Plan", price: "₹10000/year", subscription: "Yearly", description: "Pro plan. 5 sessions/week.", image: GymImg, color: "#FF5722" },
  ],

  Trainers: [
    { id: 16, title: "Personal Trainer Monthly", price: "₹500/month", subscription: "Monthly", description: "Basic trainer plan.", image: TrainerImg, color: "#FF9800" },
    { id: 17, title: "Trainer Quarterly", price: "₹1400/3 months", subscription: "Quarterly", description: "Pro trainer plan.", image: TrainerImg, color: "#FF9800" },
    { id: 18, title: "Trainer Yearly", price: "₹8000/year", subscription: "Yearly", description: "Elite trainer plan.", image: TrainerImg, color: "#FF9800" },
    { id: 19, title: "Trainer Ultimate", price: "₹15000/year", subscription: "Yearly", description: "Ultimate trainer plan.", image: TrainerImg, color: "#FF9800" },
  ],

   "Combo Pack": [
    { id: 10, title: "Yoga + Gymnastics Combo", price: "₹12000/year", subscription: "Yearly", description: "Combo plan including Yoga &  Gymnastics.", image: ComboImg, color: "#9C27B0" },
    { id: 11, title: "Gym + Trainer Combo", price: "₹14000/year", subscription: "Yearly", description: "Combo plan including Gymnastics & Trainer.", image: ComboImg, color: "#9C27B0" },
    { id: 12, title: "Yoga + Gym + Trainer Combo", price: "₹13000/year", subscription: "Yearly", description: "Combo plan including Yoga,Gymnastics & Trainer.", image: ComboImg, color: "#9C27B0" },
    { id: 13, title: "Ultimate Combo", price: "₹18000/year", subscription: "Yearly", description: "All-inclusive combo plan.", image: ComboImg, color: "#9C27B0" },
    { id: 14, title: "Special Combo", price: "₹15000/year", subscription: "Yearly", description: "Specially designed combo plan.", image: ComboImg, color: "#9C27B0" },
    { id: 15, title: "Premium Combo", price: "₹20000/year", subscription: "Yearly", description: "Premium combo for advanced members.", image: ComboImg, color: "#9C27B0" },
  ],

};

  


export const TestimonialsData = [
  { id: 1, name: "John Doe", text: "Great trainers and excellent equipment!", img: "https://picsum.photos/101/101" },
  { id: 2, name: "Steve Smith", text: "The best gym I have ever joined.", img: "https://picsum.photos/102/102" },
  { id: 3, name: "Kristen", text: "Very friendly staff and clean environment.", img: "https://picsum.photos/104/104" },
  { id: 4, name: "Ariana", text: "I achieved my fitness goals here.", img: "https://picsum.photos/103/103" },
];
