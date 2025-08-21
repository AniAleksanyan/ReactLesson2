import React from "react";
import StartLearn from "../StartLearn/StartLearn";

function Content() {
  return (
    <div className="container">
      <div className="header-info">
        <h1>
          <span>Սովորի՛ր</span> ծրագրավորում<br />
          <span>Դարձի՛ր</span> պահանջված մասնագետ
        </h1>
        <p>Որակյալ ուսուցում, անվճար պրակտիկա, երաշխավորված աշխատանք։</p>
        <div className="header-action">
          <StartLearn text="Սկսե՛լ ուսումը" />
          <a href="#video" className="but-play">
            <i className="far fa-play-circle"></i> Տեսանյութ
          </a>
        </div>
      </div>
      <img
        src="https://smartcode.am/public/image/header.svg"
        className="header-image"
      />
    </div>
  );
}

export default Content;