import "./Header.scss"

import logoIcon from "../../assets/icons/logo-icon.svg"

export function Header() {
  return (
    <header>
      <div className="container">
        <img src={logoIcon} alt="logo" />
      </div>
    </header>
  )
}
