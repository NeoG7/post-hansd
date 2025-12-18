// JSON Server-ийн URL хаяг (localhost:3000 дээр ажиллаж байгаа гэж үзнэ)
const apiUrl = "http://localhost:3000/posts";

// Хуудас ачаалагдахад posts-уудыг автоматаар ачаалъя
document.addEventListener("DOMContentLoaded", () => {
  // DOMContentLoaded event - HTML бүрэн ачаалагдсаны дараа ажиллана
  loadPosts();
  // loadPosts() функцыг дуудаж эхний posts-уудыг харуулна
});

// "Load Posts" товч дарахад posts-уудыг дахин ачаална
document.getElementById("loadPosts").addEventListener("click", loadPosts);
// getElementById - HTML дээрх "loadPosts" ID-тай элементийг олно
// addEventListener - "click" event үүсэхэд loadPosts функц ажиллана

// ШИНЭ POST НЭМЭХ (CREATE)
document.getElementById("addPost").addEventListener("click", () => {
  // "addPost" товч дарахад энэ функц ажиллана

  const title = document.getElementById("title").value.trim();
  // "title" input-ын утгыг авч, trim() нь хоосон зайг арилгана
  
  const author = document.getElementById("author").value.trim();
  // "author" input-ын утгыг авч, хоосон зайг арилгана

  if (!title || !author) return alert("Title болон Author хоосон байж болохгүй!");
  // Хоосон эсэхийг шалгаад хоосон бол мэдэгдэл гаргаад зогсоно

  fetch(apiUrl, {
    // fetch() - HTTP request илгээх функц
    method: "POST",
    // POST method - шинэ өгөгдөл үүсгэхэд ашиглана
    headers: { "Content-Type": "application/json" },
    // headers - JSON формат гэдгийг server-т мэдэгдэнэ
    body: JSON.stringify({ title, author })
    // JSON.stringify() - JavaScript объектыг JSON string болгоно
  })
  .then(res => res.json())
  // .then() - Promise амжилттай болсон үед ажиллана, response-ийг JSON хэлбэрт хөрвүүлнэ
  .then(data => {
    // Шинэ үүссэн post-ын өгөгдөл "data" дотор байна
    alert(`Шинэ post нэмэгдлээ: ID ${data.id}`);
    // Амжилттай мэдэгдэл гаргана
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    // Input талбаруудыг цэвэрлэнэ
    loadPosts();
    // Жагсаалтыг шинэчилж харуулна
  })
  .catch(err => alert("Алдаа: " + err));
  // .catch() - Алдаа гарсан үед барьж мэдэгдэнэ
});

// POST ЗАСВАРЛАХ (UPDATE)
document.getElementById("updatePost").addEventListener("click", () => {
  // "updatePost" товч дарахад энэ функц ажиллана

  const id = document.getElementById("updateId").value.trim();
  // Засварлах post-ын ID-г авна
  
  const title = document.getElementById("updateTitle").value.trim();
  // Шинэ гарчгийг авна
  
  const author = document.getElementById("updateAuthor").value.trim();
  // Шинэ зохиогчийн нэрийг авна

  if (!id || !title || !author) return alert("ID, Title, Author хоосон байж болохгүй!");
  // Хоосон эсэхийг шалгана

  fetch(`${apiUrl}/${id}`, {
    // URL дээр тухайн ID-г залгаж тодорхой post руу хандана
    method: "PUT",
    // PUT method - өгөгдлийг бүтнээр нь солихд ашиглана
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author })
    // Шинэ өгөгдлийг JSON хэлбэрт хувиргана
  })
  .then(res => res.json())
  .then(data => {
    alert(`Post шинэчлэгдлээ: ID ${data.id}`);
    // Амжилттай мэдэгдэл
    document.getElementById("updateId").value = "";
    document.getElementById("updateTitle").value = "";
    document.getElementById("updateAuthor").value = "";
    // Талбаруудыг цэвэрлэнэ
    loadPosts();
    // Жагсаалтыг шинэчлэнэ
  })
  .catch(err => alert("Алдаа: " + err));
});

// POST УСТГАХ (DELETE)
document.getElementById("deletePost").addEventListener("click", () => {
  // "deletePost" товч дарахад энэ функц ажиллана

  const delId = document.getElementById("deleteId").value.trim();
  // Устгах post-ын ID-г авна

  if (!delId) return alert("ID хоосон байна!");
  // Хоосон эсэхийг шалгана

  fetch(`${apiUrl}/${delId}`, { method: "DELETE" })
    // DELETE method - өгөгдөл устгахад ашиглана
    .then(res => {
      if (res.status === 404) throw new Error("Post олдсонгүй");
      // Хэрэв post олдохгүй бол (404 error) алдаа шидэнэ
      alert(`Post устгагдлаа: ID ${delId}`);
      // Амжилттай мэдэгдэл
      document.getElementById("deleteId").value = "";
      // Талбарыг цэвэрлэх
      loadPosts();
      // Жагсаалтыг шинэчлэх
    })
    .catch(err => alert(err.message));
    // Алдаа гарвал мэдэгдэнэ
});

// POSTS-УУДЫГ АЧААЛЖ ХАРУУЛАХ ФУНКЦ (READ)
function loadPosts() {
  // Бүх posts-уудыг татаж авч харуулах функц

  fetch(apiUrl)
    // GET request илгээнэ (default method нь GET)
    .then(res => res.json())
    // Response-ийг JSON хэлбэрт хөрвүүлнэ
    .then(posts => {
      // "posts" нь бүх post-уудын массив
      const list = document.getElementById("postsList");
      // Жагсаалт харуулах <ul> элементийг авна
      list.innerHTML = "";
      // Өмнөх агуулгыг бүрэн арилгана
      
      posts.forEach(post => {
        // forEach - массивын элемент бүрийг давтана
        const li = document.createElement("li");
        // Шинэ <li> элемент үүсгэнэ
        li.textContent = `ID: ${post.id} | ${post.title} by ${post.author}`;
        // Post-ын мэдээллийг текст хэлбэрээр оруулна
        list.appendChild(li);
        // <ul> жагсаалтанд <li>-г нэмнэ
      });
    })
    .catch(err => alert("Алдаа: " + err));
    // Алдаа гарвал мэдэгдэнэ
}