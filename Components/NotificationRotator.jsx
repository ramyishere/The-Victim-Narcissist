import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

const NotificationRotator = () => {
  const sentences = [
    "ينقذ في سلاحف بحرية يقتل حيوانات بشرية تلك قضية و تلك قضية",
    "كيف تكون ملاكا أبيض؟ يبقى ضميرك نص ضمير",
    "تنصف حركات الحرية وتنسف حركات التحرير",
    "وتوزع عطفك وحنانك على المقتول حسب الجنسية",
    "كيف تكون إنساناً راقي؟ ومطابق للإشتراطات",
    "كل كلامك لابس واقي وبتحضن كل الشجرات",
    "بتقول ع البواب الحارس وجنبك جيش بيهد مدارس",
    "واما بتقفش نفسك لابس دم.. تقول الكل ضحية",
    "تلك قضية وتلك قضية",
    "كيف أصدق هذا العالم لما بيحكي عن الإنسان؟",
    "شايف أم بتبكي ضناها علشان مات في الغارة جعان",
    "ويساوي المقتول بالقاتل بشرف ونزاهة وحيادية",
    "كيف أنامَ قريرَ العينِ؟ وأضع سدادة أذنين",
    "والعيلة المدفونة ف بيتها ممنوع حد يخش يغيتها",
    "وكأن الارض اللي فوقيهم مش تبع الكورة الأرضية",
    "كيف تعيش في سجنٍ واسع؟ زنازينه من نار ورماد",
    "وتقوم من تحت الأنقاض تتشعلق ف رقاب القاتل تجمع اشلائك وتقاتل",
    "وتوري الدنيا الكدابة كيف يسير قانون الغابة",
    "من اين طريق الحرية ومن أين تؤتى الدبابة",
    "مش فارقة العالم يتكلم موت حر وما تعيشٌ مسلّم",
    "تلهم جيل ورا جيل يتعلم كيف يعيش ويموت لقضية",
    "بننادي على عالم مين علشان يستنكر ويدين",
    "دن كما شئت فأي إدانة لما يجري جوا السلخانة مش هتخف بارود الدانة ولا قادرة ترجع له صباح",
    "تلك قضية وهذا كفاح",
  ];

  const colors = ["#780313", "#1a4734", "black"];

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomSentence =
        sentences[Math.floor(Math.random() * sentences.length)];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      setNotifications((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: randomSentence,
          color: randomColor,
        },
      ]);
    }, 90000); // كل 10 ثواني للتجربة

    return () => clearInterval(interval);
  }, []);

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "1rem",
        left: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        zIndex: 9999,
      }}
    >
      {notifications.map((note) => (
        <div
          key={note.id}
          style={{
            backgroundColor: note.color,
            color: "white",
            padding: "1rem 1.5rem",
            borderRadius: "0.5rem",
            fontSize: "0.8rem",
            fontWeight: "bold",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "0.5rem",
            width: "20rem",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <span>{note.text}</span>
            <button
              onClick={() => removeNotification(note.id)}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                cursor: "pointer",
                fontSize: "1.2rem",
              }}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          </div>
          <p
            style={{
              fontSize: "0.65rem",
              fontWeight: "400",
              position: "absolute",
              bottom: "0.2rem",
              right: "0.4rem",
              margin: 0,
              opacity: 0.8,
            }}
          >
            By: Cairokee
          </p>
        </div>
      ))}
    </div>
  );
};

export default NotificationRotator;
