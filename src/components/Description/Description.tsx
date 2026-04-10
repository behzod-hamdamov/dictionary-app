import "./Description.scss";

import { memo } from "react";

import { NotFoundPage, Phonetics } from "./";

export const Description = memo(({ fetchData }: any) => {
  return (
    <div className="description">
      {fetchData.message ? (
        <NotFoundPage fetchData={fetchData} />
      ) : (
        <>
          <Phonetics fetchData={fetchData[0]} />
        </>
      )}
    </div>
  );
});
