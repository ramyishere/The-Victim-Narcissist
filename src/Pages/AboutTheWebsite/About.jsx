import { useState } from "react";
import BackButton from "../../../Components/BackButton";
import "./about.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const About = () => {
  const [hoveredFirst, setHoveredFirst] = useState(false);
  const [hoveredSecond, setHoveredSecond] = useState(false);
  return (
    <div className="aboutContainer container-fluid ">
      <BackButton />
      <img
        src="/images/Logo.png"
        alt="Logo"
        className="logo"
        style={{ width: "20%" }}
      />
      <h1 className="title">عن الموقع</h1>
      <div className="headerOfAbout row">
        <div
          className="col-lg-6 text-center text-lg-end
"
        >
          <h1 style={{ color: "#1a4734" }}>قصة الموقع</h1>
          <p className="fs-4">
            انا رامي احمد شاب عندي 17 سنة بشتغل مطور مواقع و طبيعة شغلي ممكن
            تحطني في موقف تخليني اشتغل مع "كورباني" او حد بيدعمه السبب اساسي من
            الموقع انك تعرف مين هو النرجسي الضحية الحقيقي
          </p>
        </div>
        <div
          onMouseEnter={() => setHoveredFirst(true)}
          onMouseLeave={() => setHoveredFirst(false)}
          style={{ cursor: "pointer" }}
          className="col-lg-6"
        >
          <img
            src={
              hoveredFirst
                ? "/images/palestine green map.png"
                : "/images/palestine map.png"
            }
            alt="hover"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "all 1s ease",
              transform: hoveredFirst ? "scale(1.02)" : "scale(1)",
            }}
            className="w-50"
          />
        </div>
      </div>
      <div
        className="headerOfAbout d-flex flex-row-reverse row"
        style={{ marginTop: "5rem" }}
      >
        <div
          className="col-lg-6 text-center text-lg-end
"
        >
          <h1 style={{ color: "#780313" }}>ايه الأسم دة ؟</h1>
          <p className="fs-4">
            في البداية هتسأل نفسك عن سبب التسمية لكن دة اكتر وصف دقيق ممكن نوصفه
            ل "كورباني ناركيس باحير"
          </p>
        </div>
        <div
          onMouseEnter={() => setHoveredSecond(true)}
          onMouseLeave={() => setHoveredSecond(false)}
          style={{ cursor: "pointer" }}
          className="col-lg-6"
        >
          <img
            src={
              hoveredSecond ? "/images/red home.png" : "/images/black home.png"
            }
            alt="hover"
            style={{
              width: "50%",
              height: "100%",
              objectFit: "cover",
              transition: "all 1s ease",
              transform: hoveredSecond ? "scale(1.02)" : "scale(1)",
            }}
            className="w-50"
          />
        </div>
      </div>
      <div
        className="row mt-5 container-fluid mx-auto"
        style={{ color: "#1a4734" }}
      >
        <h1>من هو الشخص النرجسي ؟</h1>
        <div className="cards row mx-auto">
          <div className="card cardOfAbout col-lg-4" style={{ width: "18rem" }}>
            <div className="card-body">
              <h5 className="card-title" style={{ marginTop: "2rem" }}>
                معنى النرجسي في علم النفس
              </h5>
              <ul className="list-unstyled ">
                <li> عايز اعجاب مستمر</li>
                <li>عايز تعاطف مستمر</li>
                <li> بيستغل الي حواليه عشان يحقق هدفه</li>
                <li> بيبالغ في انجازاته</li>
                <li> مبيتقبلش النقد</li>
                <li> شايف نفسه انه "المختار"</li>
              </ul>
            </div>
          </div>
          <div className="card cardOfAbout col-lg-4" style={{ width: "18rem" }}>
            <div className="card-body">
              <h5 className="card-title">
                معنى الشخص الي معيش نفسه في دور الضحية في علم النفس
              </h5>
              <ul className="list-unstyled ">
                <li> بيلوم الي حواليه على مشاكله</li>
                <li>مبيتحملش مسؤولية قراراته</li>
                <li> بيستخدم الموقف لجذب التعاطف و الانتباه</li>
                <li> بيكرر في القصص الحزينة حتى بعد تجاوزها</li>
                <li>
                  {" "}
                  يدي لنفسه الحرية انه ينتقم بأي طريقة لو حد غلط غلطة صغيرة
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <h1 style={{ fontSize: "1.2rem", marginTop: "3rem", color: "#780313" }}>
        في الاول و الاخر الموقع دة اتعمل عشان يكون توعوي و احطه في معرض اعمال
        عشان اتجنب الشغل مع "كورباني" و اني أدي الدعم الكامل للبطل "معتز باسل
        خليل" دلوقتي احسن حاجة ليك انك تخش على الي القصة عشان تفهم مين "كورباني"
      </h1>
    </div>
  );
};

export default About;
