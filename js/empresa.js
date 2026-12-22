// Página da empresa: lê ?e=<id> e preenche tudo a partir de data/content.js.
(function () {
  const C = window.CONTENT;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const id = new URLSearchParams(location.search).get("e");
  const e = C.empresas.find(x => x.id === id);

  document.querySelectorAll("[data-inscricao]").forEach(a => a.href = C.nucleo.inscricao);
  document.querySelectorAll("[data-instagram]").forEach(a => a.href = C.nucleo.instagram);
  $("year").textContent = new Date().getFullYear();

  if (!e) {
    $("co-nome").textContent = "Empresa não encontrada";
    $("co-resumo").innerHTML = 'Volte para a <a href="index.html#membros" style="color:var(--indigo);font-weight:600">lista de empresas</a> e escolha uma.';
    ["sobre", "servicos", "solicitar", "outras"].forEach(s => { const el = document.querySelector("#" + s) || document.querySelector("." + s); if (el) el.hidden = true; });
    return;
  }

  document.title = `${e.nome} | Núcleo Ideia em Ação`;
  $("co-nome").textContent = e.nome;
  $("co-seg").textContent = e.segmento;
  $("co-resumo").textContent = e.resumo;
  $("co-logo").alt = `Logo de ${e.nome}`;
  $("co-sobre").innerHTML = e.sobre.map(p => `<p>${esc(p)}</p>`).join("");

  if (e.contato.instagram) { const a = $("co-ig"); a.href = "https://www.instagram.com/" + e.contato.instagram + "/"; a.hidden = false; }
  if (e.contato.site) { const a = $("co-site"); a.href = e.contato.site; a.hidden = false; }

  $("co-servicos").innerHTML = e.servicos.map((s, i) =>
    `<article class="srv"><h3>${esc(s.titulo)}</h3><p>${esc(s.descricao)}</p><a class="btn btn-ghost" href="#solicitar" data-srv="${i}">Solicitar este serviço</a></article>`
  ).join("");

  const sel = $("f-servico");
  sel.innerHTML = e.servicos.map((s, i) => `<option value="${i}">${esc(s.titulo)}${e.servicos.filter(x => x.titulo === s.titulo).length > 1 ? " " + (i + 1) : ""}</option>`).join("");
  document.querySelectorAll("[data-srv]").forEach(a => a.addEventListener("click", () => { sel.value = a.dataset.srv; }));

  $("form").addEventListener("submit", ev => {
    ev.preventDefault();
    const f = ev.target, note = $("f-note");
    if (!f.nome.value.trim() || !f.fone.value.trim()) { note.textContent = "Preencha seu nome e seu WhatsApp."; return; }
    const srv = e.servicos[+f.servico.value];
    const texto = `Olá, ${e.nome}! Sou ${f.nome.value.trim()} (${f.fone.value.trim()}), do Núcleo Ideia em Ação, e tenho interesse em: ${srv.titulo}.${f.msg.value.trim() ? "\n\n" + f.msg.value.trim() : ""}`;
    if (!e.contato.whatsapp) { note.textContent = "O WhatsApp desta empresa ainda não foi cadastrado."; return; }
    note.textContent = "";
    window.open(`https://wa.me/${e.contato.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });

  $("co-outras").innerHTML = C.empresas.filter(x => x.id !== e.id).slice(0, 3).map(x =>
    `<a class="co" href="empresa.html?e=${x.id}"><span class="co-logo"><img src="https://placehold.co/320x160/FFFFFF/9AA0C0?text=Logo" alt="" width="320" height="160" loading="lazy"></span><strong>${esc(x.nome)}</strong><small>${esc(x.segmento)}</small><span class="co-more">${x.servicos.length} serviços</span></a>`
  ).join("");
})();
