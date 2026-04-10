import "./Main.scss"

import { useState } from "react"

import {MainSearch, Description} from "./"

export const Main = () => {
  const [fetchData, setFetchData] = useState<object | null>(null)

  return (
    <main>
      <div className="container">
        <MainSearch setFetchData={setFetchData} />
        {fetchData && <Description fetchData={fetchData} />}
      </div>
    </main>
  )
}
