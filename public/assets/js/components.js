function loadHTML(id, filename)
{
  fetch(filename)
    .then((response) => response.text())
    .then((data) => {
      document.getElementById(id).innerHTML = data;
    });
}

// استدعاء الملفات
loadHTML("header", "header.html");
loadHTML("users-online-offcanvas", "users-online-offcanvas.html");
loadHTML("messeges-area", "messages.html");
loadHTML("loader", "loader.html");
loadHTML("coming-soon","coming-soon.html")
