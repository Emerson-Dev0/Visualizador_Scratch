(() => {
  const turmasEl = document.getElementById("turmas");
  const dialog = document.getElementById("jogador");
  const frame = document.getElementById("frame-jogo");
  const linkScratch = document.getElementById("abrir-scratch");

  function embedUrl(url) {
    const match = url.match(/\/projects\/(\d+)\//);
    return match ? `https://scratch.mit.edu/projects/${match[1]}/embed/` : url;
  }

  for (const turma of ["T1", "T2", "T3"]) {
    const projetos = window.PROJETOS_ONLINE.filter((projeto) => projeto.turma === turma);
    const section = document.createElement("section");
    section.className = "turma";
    const heading = document.createElement("h2");
    heading.textContent = turma;
    const grid = document.createElement("div");
    grid.className = "cards";

    for (const projeto of projetos) {
      const card = document.createElement("article");
      card.className = "card";
      const title = document.createElement("h3");
      title.textContent = projeto.titulo;
      const authors = document.createElement("p");
      authors.className = "authors";
      authors.textContent = projeto.alunos;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "play-button";
      if (projeto.url) {
        button.textContent = "Jogar online";
        button.addEventListener("click", () => {
          document.getElementById("titulo-jogo").textContent = projeto.titulo;
          document.getElementById("alunos-jogo").textContent = projeto.alunos;
          frame.src = embedUrl(projeto.url);
          linkScratch.href = projeto.url;
          dialog.showModal();
        });
      } else {
        button.textContent = "Link pendente";
        button.disabled = true;
      }
      card.append(title, authors, button);
      grid.append(card);
    }
    section.append(heading, grid);
    turmasEl.append(section);
  }

  function closePlayer() {
    frame.src = "about:blank";
    dialog.close();
  }
  document.getElementById("fechar-jogo").addEventListener("click", closePlayer);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closePlayer();
  });
  dialog.addEventListener("cancel", () => {
    frame.src = "about:blank";
  });
})();