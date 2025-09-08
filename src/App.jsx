import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./App.css";

function App() {
  const foods = [
    {
      name: "Pizza",
      description: "Cheesy and delicious Italian pizza.",
      image: "https://images.pexels.com/photos/2714722/pexels-photo-2714722.jpeg?_gl=1*1myybw7*_ga*MTg5NDk5OTEzMS4xNzU3MzQ0NjI4*_ga_8JE65Q40S6*czE3NTczNDQ2MjgkbzEkZzEkdDE3NTczNDQ2MzUkajUzJGwwJGgw"
    },
    {
      name: "Burger",
      description: "Juicy beef burger with fresh veggies.",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
    },
    {
      name: "Pasta",
      description: "Creamy pasta with mushrooms.",
      image: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
    },
    {
      name: "Salad",
      description: "Healthy and fresh vegetable salad.",
      image: "https://images.pexels.com/photos/1833333/pexels-photo-1833333.jpeg?_gl=1*1ybursc*_ga*MTg5NDk5OTEzMS4xNzU3MzQ0NjI4*_ga_8JE65Q40S6*czE3NTczNDQ2MjgkbzEkZzEkdDE3NTczNDQ3NTMkajU5JGwwJGgw"
    },
    {
      name: "Sushi",
      description: "Fresh sushi with salmon and avocado.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
    }
  ];

  return (
    <div className="App">
      <h1>Our Fresh Foods</h1>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        {foods.map((food, index) => (
          <SwiperSlide key={index}>
            <div className="card">
              <img src={food.image} alt={food.name} />
              <h2>{food.name}</h2>
              <p>{food.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default App;