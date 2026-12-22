// Preenche o site com data/content.js; o próximo encontro vem do calendário oficial (C.calendario).
(function () {
  const C = window.CONTENT;
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const MESES_LONGO = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const cal = C.calendario.map(e => ({ ...e, d: parse(e.data) }));
  const prox = cal.find(e => e.d >= hoje);

  const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const longa = d => `${d.getDate()} de ${MESES_LONGO[d.getMonth()]}`;

  if (prox) {
    set("next-date", longa(prox.d));
    set("next-year", prox.d.getFullYear());
    set("next-date-enc", `${longa(prox.d)} de ${prox.d.getFullYear()}` + (prox.nota ? ` (${prox.nota})` : ""));
  } else {
    set("next-date", "calendário de 2028 em breve"); set("next-year", ""); set("next-date-enc", "calendário de 2028 em breve");
  }
  const lista = document.getElementById("dates");
  if (lista) {
    lista.innerHTML = cal.map(e => {
      const passou = e.d < hoje, eh = prox && e === prox;
      const tag = eh ? "Próximo encontro" : (e.nota || (passou ? "Realizado" : "19h às 21h"));
      const cls = eh ? "next" : (passou ? "done" : "");
      return `<li class="${cls}"><span class="d">${e.d.getDate()}</span><span class="m">${MESES_LONGO[e.d.getMonth()]}</span><span class="t">${tag}</span></li>`;
    }).join("");
  }

  const grid = document.getElementById("emp-grid");
  if (grid) {
    grid.innerHTML = C.empresas.map(e =>
      `<a class="co" href="empresa.html?e=${e.id}">
        <span class="co-logo"><img src="assets/placeholders/logo-empresa.png" alt="" width="320" height="160" loading="lazy"></span>
        <strong>${e.nome}</strong>
        <small>${e.segmento}</small>
        <span class="co-more">${e.servicos.length} serviços</span>
      </a>`).join("");
  }

  const pg = document.getElementById("people-grid");
  if (pg) {
    pg.innerHTML = C.pessoas.map(p => {
      const foto = p.foto || "assets/placeholders/foto-pessoa.png";
      const ICONE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
      const rotulo = p.rede || "Link";
      const link = p.url
        ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${rotulo} de ${p.nome} em uma nova aba">${rotulo}${ICONE}</a>`
        : `<a href="#" class="ph" aria-disabled="true" tabindex="-1">${rotulo}${ICONE}</a>`;
      return `<figure class="pessoa"><div class="foto"><img src="${foto}" alt="${p.nome}" width="240" height="240" loading="lazy"></div><figcaption><strong>${p.nome}</strong>${link}</figcaption></figure>`;
    }).join("");
  }

  document.querySelectorAll(".pessoa a.ph").forEach(a => a.addEventListener("click", e => e.preventDefault()));

  const passados = document.getElementById("past");
  if (passados) {
    const fmt = s => { const p = s.split("-"); return p.length > 1 ? `${MESES_LONGO[+p[1] - 1]} de ${p[0]}` : p[0]; };
    passados.innerHTML = C.encontrosPassados.slice().reverse().map(e =>
      `<li><strong>${fmt(e.data)}</strong>${e.titulo}</li>`).join("");
  }

  document.querySelectorAll("[data-inscricao]").forEach(a => a.href = C.nucleo.inscricao);
  document.querySelectorAll("[data-instagram]").forEach(a => a.href = C.nucleo.instagram);
  document.getElementById("year").textContent = new Date().getFullYear();
})();
