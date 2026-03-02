import React, { useEffect, useRef, useState } from "react";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import humidity_icon from "../assets/humidity.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";

const Weather = () => {
  const [weatherData, setWeatherData] = useState(false);
  const allIcons ={
    'o1d': clear_icon,
    'o1n': clear_icon,
    'o2d': cloud_icon,
    'o2n': cloud_icon,
    'o3d': cloud_icon,
    'o3n': cloud_icon,
    'o4d': drizzle_icon,
    'o4n': drizzle_icon,
    'o9d': rain_icon,
    'o9n': rain_icon,
    '10d': rain_icon,
    '10n': rain_icon,
    '13d': snow_icon,
    '13n': snow_icon
  }

  const inputRef = useRef()

  const search = async (city) => {
    if(!city){
      alert("Please enter a city name")
      return
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`;

      const response = await fetch(url)
      const data = await response.json()
      if(!response.ok){
        alert(data.message)
          return
      }
      console.log(data)
      const icon = allIcons[data.weather[0].icon] || clear_icon
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temprature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      })
    } catch (error) {
      setWeatherData(false)
      console.error("Error fetching weather data:", error);
    }
  };

  useEffect(()=>{
    search("lahore")
  },[])
  return (
    <div className="flex flex-col items-center justify-center place-self-center p-10 rounded-[10px] bg-gradient-to-br from-[#2f4680] to-[#500ae4]">
      <div className="search-bar flex items-center gap-3 ">
        <input
        ref={inputRef}
          type="text"
          placeholder="Search for your city"
          className="h-[50px] border-none outline-none rounded-[40px] pl-[25px] text-[#626262] bg-[#edfffc] text-[18px]"
        />
        <img
        onClick={()=>search(inputRef.current.value)}
          src={search_icon}
          alt=""
          className="w-[50px] p-[15px] rounded-full bg-[#ebfffc] cursor-pointer"
        />
      </div>
      {weatherData?<>
      <img src={weatherData.icon} alt="" className="w-[150px] my-[30px]" />
      <p className="text-white text-[80px] leading-none">{weatherData.temprature}°C</p>
      <p className="text-white text-[40px]">{weatherData.location}</p>
      <div className="weather-data flex width-full color-white mt-[40px] justify-between">
        <div className="col items-start flex gap-[12px] font-[16px]">
          <img src={humidity_icon} alt="" className="width-[26px] mt-[10px]" />
          <div className="">
            <p className="text-white ">{weatherData.humidity} %</p>
            <span className="block  text-white">Humidity</span>
          </div>
        </div>
        <div className="col items-start flex gap-[12px] font-[16px]">
          <img src={wind_icon} alt="" className="width-[26px] mt-[10px]" />
          <div className="">
            <p className="text-white ">{weatherData.windSpeed} Km/h</p>
            <span className="block  text-white">Wind speed</span>
          </div>
        </div>
      </div>
      </>:<></>}
      
    </div>
  );
};

export default Weather;
