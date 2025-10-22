import React, { useEffect, useState } from "react";
import Color from "color";
import "./ChooseColor.css";
import UpdateBusinessCardModal from "@/dashboard/business/pages/BusinessCard/BusinessCardOverview/Modal/EditBusinessCard/EditBusinessCard";

function GenerateColors({
  backgroundColor,
  textColor,
  heading,
  setCustomColor,
  cardID
}: {
  backgroundColor?: (param: string) => void;
  heading?: string;
  cardID?: string;
  textColor?: (param: string) => void;
  setCustomColor?: (param: boolean) => void;
}) {
  const [colors, setColors] = useState<{ bg: string; text: string; }[]>([]);
  const [isUpdateCardModalOpen, setIsUpdateCardModalOpen] = useState(false);
  const generateColorPair = () => {
    try {
      // Generate a random color
      const randomHex = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
      const color1 = Color(randomHex);

      // Get the complementary color for contrast
      const color2 = color1.rotate(180);

      // Determine text color for contrast (white for dark bg, black for light bg)
      const textColor1 = color1.isDark() ? "#fff" : "#000";
      const textColor2 = color2.isDark() ? "#fff" : "#000";

      setColors((prev) => {
        const newColors = [
          { bg: color1.hex(), text: textColor1 },
          { bg: color2.hex(), text: textColor2 },
          ...prev,
        ];
        return newColors.length > 14 ? newColors.slice(0, 14) : newColors;
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    for (let i = 0; i < 9; i++) {
      generateColorPair();
    }
  }, []);

  return (
    <div className="choose_color">
      {heading && <h3 className="choose_color__heading">{heading}</h3>}
      <div className="choose_color-main-container">
        {colors.map((color, index) => (
          <div
            key={index}
            style={{
              backgroundColor: color.bg,
              color: color.text,
            }}
            onClick={() => {
              if (backgroundColor) backgroundColor(color.bg);
              if (textColor) textColor(color.text);
            }}
            className="choose_color-container"
          >
            <div
              style={{
                backgroundColor: color.text,
              }}
              className="semi-circle"
            ></div>
          </div>
        ))}
      </div>
      <div className="choose_color_bottom">
        <button
          className="choose_color_bottom-btn"
          onClick={generateColorPair}
        >
          Load more colors
        </button>
        {!cardID && <button
          className="choose_color_bottom-btn choose_color_bottom-btn__light"
          onClick={() => {
            if (setCustomColor) setCustomColor(true);
          }}
        >
          Customize card
        </button>}

      </div>
      <div className="choose_color_bottom">


        {cardID && <>
          <button
            className="choose_color_bottom-btn choose_color_bottom-btn__light"
            onClick={() => {
              if (setCustomColor) setCustomColor(true);
            }}
          >
            Customize card
          </button>
          <button
            className="choose_color_bottom-btn choose_color_bottom-btn__light"
            onClick={() => {
              if (cardID) setIsUpdateCardModalOpen(true);
            }}
          >
            Edit card
          </button>
        </>
        }
      </div>
      {isUpdateCardModalOpen && cardID && <UpdateBusinessCardModal cardID={cardID} itemPreviewModalOpen={isUpdateCardModalOpen} togglePreviewModal={setIsUpdateCardModalOpen} />}
    </div>
  );
}

export default GenerateColors;
