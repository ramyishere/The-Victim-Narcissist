import { useEffect, useState } from "react";
import "./App.css";
import { useTranslation } from "react-i18next";
import Homepage from "../src/Pages/HomePage/Homepage";
import "bootstrap/dist/css/bootstrap.min.css";
import About from "./Pages/AboutTheWebsite/About";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./Footer";
import IconLoading from "../Components/IconLoading";
import CheckHumanity from "../Components/CheckHumanity";
import Story from "./Pages/Story/Story";
import News from "./Pages/News/News";
import Blog from "./Pages/Blog/Blog";
import NotificationRotator from "../Components/NotificationRotator";

function App() {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [humanChecked, setHumanChecked] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (humanChecked) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [location, humanChecked]);

  if (!humanChecked) {
    return <CheckHumanity onFinish={() => setHumanChecked(true)} />;
  }

  return (
    <div>
      {loading ? (
        <IconLoading />
      ) : (
        <>
          <NotificationRotator />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/story" element={<Story />} />
            <Route path="/news" element={<News />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
