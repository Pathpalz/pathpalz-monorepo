import React from "react";
import Flag from "react-world-flags";
import "./languageSelect.css";
import { FaGlobe } from "react-icons/fa";
import { useSetting } from "@/states/setting";

const languages = [
  { code: "GB", name: "United Kingdom", country: "GB", currency: "GBP" },
  { code: "NG", name: "Nigeria", country: "NG", currency: "NGN" },
];

const LanguageSelector = () => {
  const selected = useSetting((state) => state.selected);
  const updateSelected = useSetting((state) => state.updateSelected);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCode = e.target.value;
    const selectedOption = e.target.selectedOptions[0];
    const selectedCurrency = selectedOption.getAttribute("data-currency") || "";
    updateSelected({ code: selectedCode, currency: selectedCurrency });
  };

  return (
    <div className="language-block">
      <div className="flag-container">
        {selected.code !== "GL" ? (
          <Flag code={selected.code} className="flag" />
        ) : (
          <FaGlobe />
        )}
      </div>
      <select
        id="language-selector"
        value={selected.code}
        onChange={handleLanguageChange}
        className="language-selector"
      >
        <option
          title="Select to see globally available products"
          value="GL"
          className="language-selector__no-option"
          data-currency={"global"}
          data-country={"global"}
        >
          GL
        </option>
        {languages.map((lang) => (
          <option
            key={lang.code}
            value={lang.code}
            data-currency={lang.currency}
          >
            {lang.code}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
