import React from 'react';
import { getElementImage } from '../data/elementImages';

function ElementCard({ element }) {
  const imageUrl = getElementImage(element.symbol, element.name, 900, 900);
  const backgroundStyle = {
    backgroundImage: `linear-gradient(180deg, rgba(2, 10, 30, 0.26), rgba(2, 10, 30, 0.42)), url("${imageUrl}")`,
  };

  return (
    <div className="element-card" style={backgroundStyle} title={`${element.name} visual`}>
      <span className="element-symbol">{element.symbol}</span>
      <p className="element-name">{element.name}</p>
    </div>
  );
}

export default ElementCard;
