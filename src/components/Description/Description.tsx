import "./Description.scss"

import { memo } from "react"

import { NotFoundPage } from "../NotFoundPage/NotFoundPage"

export const Description = memo(({fetchData}: any) => {
  return (
    <div className="description">
      {fetchData.message ? <NotFoundPage fetchData={fetchData} /> : ""}
    </div>
  )
})
