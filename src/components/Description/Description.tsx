import "./Description.scss";

import { memo } from "react";

import { NotFoundPage, Phonetics, PartOfSpeech, SourceUrl } from "./";

export const Description = memo(({ fetchData }: any) => {
  return (
    <div className="description">
      {fetchData.message ? (
        <NotFoundPage fetchData={fetchData} />
      ) : (
        <>
          <Phonetics fetchData={fetchData[0]} />
          {fetchData[0].meanings.map((meaning: object, i: number) => (
            <PartOfSpeech meaning={meaning} key={i} />
          ))}
          <SourceUrl url={fetchData[0].sourceUrls[0]} />
        </>
      )}
    </div>
  );
});
