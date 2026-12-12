import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleInfo,
  faLanguage,
  faMapLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Homepage.css";
import HomePageButtons from "./HomePageButtons";
import CheckHumanity from "../../../Components/CheckHumanity";
import ModalComponent from "../../../Components/ModalComponent";
import logo from "../../assets/Logo.png";
import mapImage from "../../assets/Colourful Minimal Brainstorm Roadmap Mind Map عربي.png";

<img
  src={mapImage}
  alt="خريطة الموقع"
  style={{ width: "100%", height: "auto", borderRadius: "8px" }}
/>;

const Homepage = () => {
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);

  return (
    <div className="homePageContainer">
      <div className="icons ms-auto w-100 d-flex flex-column">
        {/* أيقونة المعلومات */}
        <FontAwesomeIcon
          icon={faCircleInfo}
          className="icon"
          onClick={() => setShowInfoModal(true)}
          style={{ cursor: "pointer" }}
        />

        {/* أيقونة الخريطة */}
        <FontAwesomeIcon
          icon={faMapLocationDot}
          className="icon"
          onClick={() => setShowMapModal(true)}
          style={{ cursor: "pointer" }}
        />
      </div>

      <div>
        <img
          src="/images/Logo.png"
          alt="The Victim Narcissit Logo"
          className="logo"
        />
      </div>

      <HomePageButtons />

      {/* Modal المعلومات */}
      <ModalComponent
        show={showInfoModal}
        onClose={() => setShowInfoModal(false)}
        title="الدليل"
        size="md"
      >
        <p>
          أنا رامي أحمد، شاب مصري، عندي 17 سنة، وبشتغل مطور مواقع. <br />
          في مواقع ومنصات عمل حر بيكون فيها أشخاص زي باحير أو بيدعموه. أنا ضميري
          ما يخلينيش أقبل، ولو 1%، إني أنسى كل اللي باحير عمله من حاجات غير
          آدمية في حق خليل. عشان كده، عملت الموقع ده. <br />
          الموقع ده هيكون الأول في معرض أعمالي. عشان كده، لو أنت شايف إن باحير
          شخصية كويسة، وإن الغلط على خليل، فأنا مش هعرف أشتغل معاك. <br />
          فكر بعقلك كويس في الموضوع ده. ومن خلال الموقع ده، أحب أوجه كرهي وبغضي
          لباحير. <br />
          وكامل الأسف، والاعتذار، والتقدير لخليل. حقيقة، أنا بعتذر من كل قلبي.
          ولو مش فاهم مين خليل، تابع الموقع ده. نصيحة، خش على الخريطة عشان تفهم
          تمشي إزاي.
        </p>
      </ModalComponent>

      {/* Modal الخريطة */}
      <ModalComponent
        show={showMapModal}
        onClose={() => setShowMapModal(false)}
        title="الخريطة"
      >
        <img
          src="/images/Colourful Minimal Brainstorm Roadmap Mind Map.png"
          alt="خريطة الموقع"
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
      </ModalComponent>
    </div>
  );
};

export default Homepage;
