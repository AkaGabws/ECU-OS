import React from 'react';
import TripCard from '../components/TripCard';
import MusicCard from '../components/MusicCard';
import { FaCloudSun } from 'react-icons/fa';
import mockData from '../data/mockData';
import '../styles/ViagemMode.css';

const ViagemMode = () => {
  const { trip, weather, music } = mockData;
  return (
    <div className="mode-content viagem-mode">
      <h2 className="mode-title"><FaCloudSun /> Viagem</h2>
      <div className="trip-weather">
        <div className="weather-widget">
          <span className="weather-icon">{weather.icon}</span>
          <span className="weather-temp">{weather.temp}°C</span>
          <span className="weather-desc">{weather.condition}</span>
        </div>
        <TripCard 
          distance={trip.distanceRemaining}
          eta={trip.eta}
          cost={trip.costEstimated}
          consumption={trip.consumptionPredicted}
        />
      </div>
      <MusicCard title={music.title} artist={music.artist} album={music.album} />
    </div>
  );
};

export default ViagemMode;