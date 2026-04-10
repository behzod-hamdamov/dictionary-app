import "./Phonetics.scss";

import { useMemo, useCallback, memo } from "react";

export const Phonetics = memo(({ fetchData }: any) => {
  const audioObjects = useMemo((): object => {
    return fetchData.phonetics.map((url: any): object => {
      return url.audio && new Audio(url.audio);
    });
  }, [fetchData]);

  const handlePlay = useCallback((index: number): void => {
    console.log(index);
    audioObjects[index].play();
  }, [fetchData]);

  return (
    <div className="phonetics">
      <div className="title">
        <h1>{fetchData.word}</h1>
        <h3>{fetchData.phonetic}</h3>
      </div>
      <div className="btns">
        {fetchData.phonetics.map((btn: any, index: number) => (
          <button
            onClick={() => {
              btn.audio ? handlePlay(index) : "";
            }}
            className={btn.audio ? "" : "disabled"}
            key={index}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0 0V21L21 10.5L0 0Z"
                fill="#A445ED"
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
})
