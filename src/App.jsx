import React from "react";
import Header from "./components/Header/header";
import Content from "./components/Content/content";

function App() {
  const navItems = ["Դասընթացներ", "Առավելություններ", "Թրեյներներ", "Մեր Մասին"];

  return (
    <>
      <Header navItems={navItems} />
      <Content />
    </>
  );
}

export default App;