import "./Header.scss"

import logoIcon from "../../assets/icons/logo-icon.svg"

import { FontSelect } from "../FontSelect/FontSelect"

export function Header() {
  return (
    <header>
      <div className="container">
        <img src={logoIcon} alt="logo" />
        <div className="options">
          <FontSelect />
        </div>
      </div>
    </header>
  )
}
