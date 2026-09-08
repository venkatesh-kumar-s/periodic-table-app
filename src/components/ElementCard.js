import React from "react";
import { getElementImage } from "../data/elementImages";
import { useExtractColors } from "react-extract-colors";

function ElementCard({ element, key }) {
  const imageUrl = getElementImage(element.symbol, element.name, 900, 900);
  const { colors, dominantColor, darkerColor, lighterColor, loading, error } =
    useExtractColors(imageUrl);
  const backgroundStyle = {
    background: dominantColor,
    filter: `drop-shadow(0 0 4px ${darkerColor})`,
  };

  return (
    <div
      className="element-card"
      style={backgroundStyle}
      title={`${element.name}`}
      onMouseEnter={(e) => (
        (e.currentTarget.style.background = lighterColor),
        (e.currentTarget.parentNode.style.filter = `drop-shadow(0 0 8px ${darkerColor})`)
      )}
      onMouseLeave={(e) => (
        (e.currentTarget.style.background = dominantColor),
        (e.currentTarget.parentNode.style.filter = `none`)
      )}
    >
      <span className="element-symbol">{element.symbol}</span>
      <p className="element-name">{element.name}</p>
    </div>
  );
}

export default ElementCard;
