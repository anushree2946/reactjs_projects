import React, { useState } from "react";
import Axios from "axios";
import { WeatherIcons } from "./WeatherIcons";
import WeatherComponent from "./components/WeatherComponent";
import CityComponent from "./components/CityComponent";

import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

function App() {
  const [city, updateCity] = useState();
  const [weather, updateWether] = useState();
  const [error, setError] = useState(false);

  const fetchWeather = async (e) => {
    e.preventDefault();
    const APIKEY = "2ab0bd1056c4d7ae4d878a816a47b77f";

    try {
      const response = await Axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`
      );
      updateWether(response.data);
      setError(false); 
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError(true); 
    }
  };

  return (
    <div className="mt-5">
      <h3 className="text-center">Weather App</h3>

      {city && weather ? (
        <WeatherComponent weather={weather} city={city} />
      ) : (
        <CityComponent updateCity={updateCity} fetchWeather={fetchWeather} />
      )}


      <Modal show={error} onHide={() => setError(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Error</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Error fetching the weather data. Please provide a correct city name.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setError(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default App;
