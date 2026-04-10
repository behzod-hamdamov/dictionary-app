import "./MainSearch.scss";

import searchIcon from "../../assets/icons/search-icon.svg";
import { memo, useCallback, useState } from "react";

interface IProps {
  setFetchData: React.Dispatch<React.SetStateAction<object>>;
};

export const MainSearch = memo(({setFetchData}: IProps) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputError, setInputError] = useState<boolean>(false);
  
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(e.target.value.trimStart());
    setInputError(false)
  }, [inputValue]);

  const getFetchData = useCallback((url: string): undefined | void => {
    if (!url.length) {
      setInputError(true)
      return
    }

    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + url)
      .then(res => res.json())
      .then(data => {
        setFetchData(data)
        setInputValue("")
      })
  }, [setFetchData])

  const handleDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      getFetchData(inputValue)
    }
  }, [inputValue, getFetchData]);

  const handleClick = useCallback((): void => {
    getFetchData(inputValue)
  }, [inputValue, getFetchData])

  return (
    <div className="main-search">
      <div className="input">
        <input
          value={inputValue}
          type="text"
          placeholder="Search for..."
          onChange={handleChange}
          onKeyDown={handleDown}
          className={`${inputError ? "error" : ""}`}
        />
        <img src={searchIcon} alt="icon" onClick={handleClick} />
      </div>
      {inputError && <span>Whoops, can’t be empty…</span>}
    </div>
  );
})
