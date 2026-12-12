import BackButton from "../../../Components/BackButton";
import "./blog.css";
import data from "./araBlog.json";
const Blog = () => {
  return (
    <div>
      <BackButton />
      <img
        src="/images/Logo.png"
        alt="Logo"
        className="logo"
        style={{ width: "20%" }}
      />
      <h1 className="title">المدونة</h1>
      <div className="cardsContainer row">
        {data.map((item, index) => (
          <div key={index} className="cardContainer col-lg-4">
            <img className="cardImg" src={item.img} alt="" />
            <p className="typeOfBlog"> {item.type}</p>
            <h2 className="cardTitle">{item.title}</h2>
            <p className="cardDescribtion">{item.describtion}</p>
            <p className="cardDate">Date: {item.date}</p>
            <p className="by">من صناعة: {item.by}</p>
            <a className="cardLink btn" href={item.link} target="_blank">
              للمزيد
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
