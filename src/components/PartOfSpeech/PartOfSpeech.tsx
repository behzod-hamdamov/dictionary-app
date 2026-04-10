import "./PartOfSpeech.scss"

import { memo } from "react"

export const PartOfSpeech = memo(({meaning}: any) => {
  return (
    <div className="noun">
      <div className="noun-header">
        <h5><i>{meaning.partOfSpeech}</i></h5>
        <span></span>
      </div>
    </div>
  )
})
