import "./Definition.scss"

import { memo } from "react";

export const Definition = memo(({ definitions }: any) => {

  return (
    <div className="definition">
      <h4>Meaning</h4>
      <ul>
        {definitions.map((item: any, i: number) => (
          <li key={i}>
            <h5>
              <span className="dot"></span>
              <span>{item.definition}</span>
            </h5>
            {item.example && <span className="example">"{item.example}"</span>}
          </li>
        ))}
      </ul>
    </div>
  );
});
