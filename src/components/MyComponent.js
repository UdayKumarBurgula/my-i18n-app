import React from "react";
import { useTranslation } from "react-i18next";
function MyComponent(){
  const { t,i18n } = useTranslation(["myTranslation"]);
  return(<div>
    <h2>{t("greeting")}</h2>
    <p>{t("msg")}</p>
    <button onClick={()=>i18n.changeLanguage("en")}>English</button>
      <button onClick={() => i18n.changeLanguage("hi")}>हिन्दी</button>
      <button onClick={() => i18n.changeLanguage("te")}>తెలుగు</button>
  </div>);
}
export default MyComponent;