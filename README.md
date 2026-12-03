# Visualizador Scratch

Galeria de projetos da Jornada Tecnológica SKA Tech Hub, de 2023 a 2026.

## Visualizador offline

Abra [a galeria offline](Visualizador_Offline/detalhe-projeto-modelo.html) no navegador. Ela executa os jogos locais exportados em HTML. Os arquivos originais disponíveis em formato Scratch ficam em [jogos_sabado](Visualizador_Offline/jogos_sabado/).

Para adicionar um jogo local, exporte o projeto para HTML, salve-o em 'Visualizador_Offline/Jogos_HTML/' e ajuste o iframe da página correspondente em 'Visualizador_Offline/pagina-jogos/'.

## Visualizador online

Abra [a galeria online](Visualizador_Online/index.html). Ela usa o mesmo layout, com os jogos incorporados por links públicos do Scratch. Projetos sem um link cadastrado exibem **Link pendente**.

Para cadastrar um link, edite a área do jogo na página correspondente em 'Visualizador_Online/pagina-jogos/' e use o endereço de incorporação do Scratch.

    <iframe class="project-frame" src="https://scratch.mit.edu/projects/ID/embed/" title="Nome do jogo" allow="autoplay; fullscreen" allowfullscreen></iframe>

O [workflow do GitHub Pages](.github/workflows/deploy-online.yml) publica 'Visualizador_Online/' nas alterações da branch configurada e também pode ser executado manualmente.
