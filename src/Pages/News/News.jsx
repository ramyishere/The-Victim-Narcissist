import BackButton from "../../../Components/BackButton";
import data from "./arabicNews.json";
import "/src/Pages/News/News.css";
import "bootstrap/dist/css/bootstrap.min.css";

const News = () => {
  return (
    <div>
      <BackButton />
      <img
        src="/images/Logo.png"
        alt="Logo"
        className="logo"
        style={{ width: "20%" }}
      />
      <h1 className="title">الأخبار</h1>
      <div className="cardsContainer row">
        {data.map((item, index) => (
          <div key={index} className="cardContainer ">
            <img className="cardImg" src={item.img} alt="" />
            <h2 className="cardTitle">{item.title}</h2>
            <p className="cardDescribtion">{item.discrebtion}</p>
            <p className="cardDate">Date: {item.date}</p>
            <a className="cardLink btn" href={item.link} target="_blank">
              للمزيد
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
