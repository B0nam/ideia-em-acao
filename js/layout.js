// Cabeçalho e rodapé compartilhados por todas as páginas (um só lugar para editar o menu).
(function () {
  const page = location.pathname.split("/").pop() || "index.html";
  const section = page === "empresa.html" ? "empresas.html" : page;
  const links = [
    ["O núcleo", "index.html#sobre"],
    ["Método", "index.html#metodo"],
    ["Encontros", "index.html#encontros"],
    ["Local", "index.html#local"],
    ["Empresas", "empresas.html"],
  ];
  const current = h => h === section ? ' aria-current="page"' : "";
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html"><img src="assets/img/logo.jpg" alt="" width="38" height="38"><span>Ideia em Ação</span></a>
      <ul id="menu">${links.map(([t, h]) => `<li><a href="${h}"${current(h)}>${t}</a></li>`).join("")}</ul>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
      <a class="btn btn-primary" data-inscricao href="#">Quero participar</a>
    </div>`;
    const b = header.querySelector(".menu-btn"), ul = header.querySelector("#menu");
    b.addEventListener("click", () => { const o = ul.classList.toggle("open"); b.setAttribute("aria-expanded", o); });
    ul.addEventListener("click", e => { if (e.target.closest("a")) { ul.classList.remove("open"); b.setAttribute("aria-expanded", "false"); } });
  }
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `<div class="wrap">
      <span>© <span id="year"></span> Núcleo Ideia em Ação, um núcleo do Programa Empreender da ACIM Maringá.</span>
      <a data-instagram href="#" target="_blank" rel="noopener">@nucleoideiaemacao</a>
    </div>`;
  }
})();
