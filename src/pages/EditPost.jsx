import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function EditPost() {
  const username = "mintra";

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: ส่งข้อมูลแก้ไขไป backend
    alert("Post updated (demo)");
  };

  return (
    <>
      <Navbar variant="owner" username={username} />

      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-500 p-6">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 mt-6">
          <h1 className="text-2xl font-bold text-center mb-6">Edit Post</h1>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                defaultValue="KBTG วางเป้าโคดติว AgentiC AI ในปี 2025 ทำงานร่วมกับ AI เหมือนเป็นคน ๆ หนึ่ง"
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Summary</label>
              <input
                type="text"
                defaultValue="ในช่วงที่ผ่านมา AI ถือเป็นเทคโนโลยีที่เข้ามาเปลี่ยนแปลงสังคมอย่างรวดเร็ว และสำคัญต่อธุรกิจยุคใหม่"
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Content</label>

              <div className="flex flex-wrap items-center gap-2 border border-b-0 rounded-t-md px-3 py-2 text-xs text-gray-600">
                <button type="button" className="px-2 py-1 border rounded">
                  B
                </button>
                <button type="button" className="px-2 py-1 border rounded">
                  I
                </button>
                <button type="button" className="px-2 py-1 border rounded">
                  U
                </button>
                <span className="ml-auto text-gray-500">Normal</span>
              </div>

              <textarea
                rows={8}
                defaultValue={`ในช่วงที่ผ่านมา AI ถือเป็นเทคโนโลยีที่เข้ามาเปลี่ยนแปลงสังคมและอุตสาหกรรมอย่างรวดเร็ว และสร้างคำถามสำคัญต่อการใช้ในภาคธุรกิจ…`}
                className="w-full border rounded-b-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Upload Image
              </label>
              <input
                type="file"
                className="w-full text-sm file:mr-3 file:px-4 file:py-2 file:border-0 file:rounded-md file:bg-indigo-600 file:text-white hover:file:bg-indigo-700"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-md"
            >
              Update Post
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
