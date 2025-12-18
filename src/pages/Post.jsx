// src/pages/Post.jsx
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock Login Check
  const user = localStorage.getItem("user");

  // ตัวอย่างข้อมูลโพสต์
  const posts = {
    1: {
      title:
        "ซีอีโอรักษาการณ์ Intel บอก ซีอีโอคนใหม่ต้องสร้างพื้นฐานในการขยายการผลิตปี",
      date: "05 December 2024 - 23:26",
      author: "mintra",
      content: `
ในช่วงไม่กี่ปีที่ผ่านมา Intel กำลังอยู่ท่ามกลางการแข่งขันที่ดุเดือดในอุตสาหกรรมเซมิคอนดักเตอร์ ทั้งจาก TSMC และผู้เล่นรายใหม่ ๆ ทำให้บริษัทต้องเร่งลงทุนด้านการผลิตและเทคโนโลยีกระบวนการผลิตชิปอย่างจริงจัง ซีอีโอรักษาการณ์ของ Intel จึงออกมาเน้นย้ำว่า ซีอีโอคนใหม่ที่จะเข้ามารับตำแหน่งต่อ จะต้อง “สร้างพื้นฐานด้านการผลิตให้แข็งแรงกว่าที่เคย” เพื่อให้ Intel กลับมายืนแถวหน้าของโลกชิปได้อีกครั้ง

ทิศทางสำคัญที่ถูกพูดถึงคือการลงทุนในโรงงานผลิตชิปรุ่นใหม่ (fabs) การผลักดันเทคโนโลยีกระบวนการผลิตระดับต่ำกว่า 5 นาโนเมตร และการรุกตลาด Foundry ให้มากขึ้น เพื่อดึงลูกค้ารายใหญ่ ๆ ที่ต้องการผู้ผลิตชิปทางเลือกนอกจาก TSMC รวมไปถึงการทำงานร่วมกับพันธมิตรด้านซอฟต์แวร์และคลาวด์ เพื่อสร้าง ecosystem ที่ครบวงจรทั้งฮาร์ดแวร์และซอฟต์แวร์
      `,
      image: "/MERN1.png",
    },

    2: {
      title:
        "KBTG วางเป้าโคดติบ AgentiC AI ในปี 2025 ทำงานร่วมกับ AI เหมือนเป็นคน ๆ หนึ่ง",
      date: "06 December 2024 - 21:11",
      author: "mintra",
      content: `
ในยุคที่ AI ไม่ได้เป็นเพียงเครื่องมือช่วยงานเล็ก ๆ อีกต่อไป แต่กลายเป็น “เพื่อนร่วมทีม” ที่สามารถคิด วางแผน และลงมือทำงานได้เอง KBTG จึงประกาศวิสัยทัศน์ใหม่กับ AgentiC AI ว่าภายในปี 2025 ต้องการสร้างระบบ AI ที่ทำงานร่วมกับมนุษย์ได้เหมือนเป็นคนหนึ่งในทีมจริง ๆ ไม่ใช่แค่บอทตอบคำถาม หรือโมเดลที่ใช้วิเคราะห์ข้อมูลเบื้องต้นเท่านั้น

AgentiC AI ถูกออกแบบมาในแนวคิดของ “AI Agent” ที่สามารถรับโจทย์เชิงซับซ้อน วางลำดับขั้นตอน แบ่งงานย่อย และประสานงานกับระบบอื่น ๆ ได้เอง ตัวอย่างเช่น การช่วยวิเคราะห์ข้อมูลลูกค้าหลายแหล่ง
      `,
      image: "/MERN2.png",
    },
  };

  const post = posts[id];

  if (!post) {
    return <h1 className="text-center mt-20 text-2xl">ไม่พบโพสต์นี้</h1>;
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen p-6 bg-gradient-to-br from-purple-500 via-blue-500 to-purple-600 pt-20">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-2xl">
          {/* Title */}
          <h1 className="text-3xl font-bold text-center mb-3">{post.title}</h1>

          <p className="text-center text-gray-500">{post.date}</p>
          <p className="text-center text-blue-600 mb-4">By @{post.author}</p>

          {/* แสดงปุ่มเฉพาะตอน login */}
          {user && (
            <div className="text-center my-4">
              <button
                onClick={() => navigate(`/edit/${id}`)}
                className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Edit Post
              </button>
            </div>
          )}

          {/* CONTENT */}
          <p className="leading-7 text-gray-700 whitespace-pre-line mb-6">
            {post.content}
          </p>

          {/* IMAGE - ปรับให้ใหญ่แบบตัวอย่าง */}
          <img
            src={post.image}
            alt="post-img"
            className="w-full max-h-[550px] object-cover rounded-xl shadow-xl"
          />
        </div>
      </div>

      <Footer />
    </>
  );
}
