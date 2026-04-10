import { useState } from "react"

import {MainSearch} from "./"

export const Main = () => {
  const [fetchData, setFetchData] = useState<object>(null)

  return (
    <main>
      <div className="container">
        <MainSearch setFetchData={setFetchData} />
      </div>
    </main>
  )
}
