import "./Header.scss"

import logoIcon from "../../assets/icons/logo-icon.svg"

import { FontSelect, ModeToggle } from "./"

export function Header() {
  return (
    <header>
      <div className="container">
        <img src={logoIcon} alt="logo" />
        <div className="options">
          <FontSelect />
          <span></span>
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
