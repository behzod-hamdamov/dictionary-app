import "./PartOfSpeech.scss"

import { Definition } from "./"

import { memo } from "react"

export const PartOfSpeech = memo(({meaning}: any) => {
  console.log(meaning);
  return (
    <div className="part-of-speech">
      <div className="part-of-speech-header">
        <h5><i>{meaning.partOfSpeech}</i></h5>
        <span></span>
      </div>
      <Definition definitions={meaning.definitions} />
    </div>
  )
})
