import "./NotFoundPage.scss"

import { memo } from "react";

export const NotFoundPage = memo(({ fetchData }: any) => {
  return (
    <div className="not-found-page">
      <span>😕</span>
      <h5>{fetchData.title}</h5>
      <p>{fetchData.message + " " + fetchData.resolution}</p>
    </div>
  );
});
