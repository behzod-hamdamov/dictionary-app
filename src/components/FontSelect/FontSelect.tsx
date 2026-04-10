import React, { useCallback, useEffect, useState } from "react";

import "./FontSelect.scss";

import downArrowIcon from "../../assets/icons/down-arrow-icon.svg";

export const FontSelect = () => {
  interface IFontType {
    fontName: string;
    fontFamily: string;
  }

  const storedFont = localStorage.getItem("localFont");
  const localFont: IFontType | null = storedFont
    ? JSON.parse(storedFont)
    : null;
  
  const defaultFont: IFontType = {
    fontName: "Sans Serif",
    fontFamily: "sans-serif",
  };

  const [dropdownActive, setDropdownActive] = useState<boolean>(false);
  const [fontType, setFontType] = useState<IFontType>(localFont || defaultFont);

  const handleDropdown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>): void => {
      e.stopPropagation();
      setDropdownActive(!dropdownActive);
    },
    [dropdownActive]
  );

  const handleSelect = useCallback(
    (fontName: string, fontFamily: string): void => {
      setDropdownActive(false);
      setFontType({ fontName, fontFamily });
      localStorage.setItem(
        "localFont",
        JSON.stringify({ fontName, fontFamily })
      );
    },
    []
  );

  useEffect((): void => {
    const body = document.querySelector("body");

    if (!body) return;

    body.classList.remove("sans-serif");
    body.classList.remove("serif");
    body.classList.remove("mono");
    body.classList.add(fontType.fontFamily);
  }, [fontType]);

  return (
    <div
      className={`font-select ${dropdownActive ? "active" : ""}`}
      onClick={handleDropdown}
    >
      <h5>{fontType.fontName}</h5>
      <img src={downArrowIcon} alt="down-arrow-icon" />
      <ul
        onClick={(e: React.MouseEvent<HTMLUListElement>): void => {
          e.stopPropagation();
        }}
      >
        <li
          onClick={(): void => {
            handleSelect("Sans serif", "sans-serif");
          }}
        >
          Sans Serif
        </li>
        <li
          onClick={(): void => {
            handleSelect("Serif", "serif");
          }}
        >
          Serif
        </li>
        <li
          onClick={(): void => {
            handleSelect("Mono", "mono");
          }}
        >
          Mono
        </li>
      </ul>
    </div>
  );
};
