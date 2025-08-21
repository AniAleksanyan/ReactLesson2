import React from "react";
import Logo from "../Logo/logo";
import Nav from "../Nav/nav";
import StartLearn from "../StartLearn/StartLearn";

function Header(props) {
  return (
    <header>
      <Logo />
      <Nav items={props.navItems} />
      <StartLearn text="Սկսե՛լ ուսումը" />
    </header>
  );
}

export default Header;