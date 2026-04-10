import "./PartOfSpeech.scss";

import { Definition, SemanticRel } from "./";

import { memo } from "react";

export const PartOfSpeech = memo(({ meaning }: any) => {
  return (
    <div className="part-of-speech">
      <div className="part-of-speech-header">
        <h5>
          <i>{meaning.partOfSpeech}</i>
        </h5>
        <span></span>
      </div>
      <Definition definitions={meaning.definitions} />
      {!meaning.synonyms.length ? (
        ""
      ) : (
        <SemanticRel semantic={meaning.synonyms} semanticName="Synonyms" />
      )}
      {!meaning.antonyms.length ? (
        ""
      ) : (
        <SemanticRel semantic={meaning.antonyms} semanticName="Antonyms" />
      )}
    </div>
  );
});
