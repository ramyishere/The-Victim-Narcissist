import "../HomePage/Homepage.css";
import { Link } from "react-router-dom";
const HomePageButtons = () => {
  return (
    <div className="buttonsContainer">
      <Link className="button homePageButton" to="/about">
        عن الموقع
      </Link>
      <Link className="button homePageButton" to="/story">
        القصة
      </Link>
      <Link className="button homePageButton newsButton" to="/news">
        الاخبار
        <span className="age-ribbon">+16</span>
      </Link>

      <Link className="button homePageButton" to="/blog">
        مدونة
      </Link>
    </div>
  );
};

export default HomePageButtons;
