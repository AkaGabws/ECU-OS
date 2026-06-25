import React from 'react';
import { FaMusic } from 'react-icons/fa';
import '../styles/MusicCard.css';

const MusicCard = ({ title, artist, album }) => {
  return (
    <div className="music-card">
      <FaMusic className="music-icon" />
      <div className="music-info">
        <div className="music-title">{title}</div>
        <div className="music-artist">{artist}</div>
        <div className="music-album">{album}</div>
      </div>
    </div>
  );
};

export default MusicCard;