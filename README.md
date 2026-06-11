# Site Dia dos Namorados — presente para Gabriel

Pequeno site estático pensado para GitHub Pages. Tema preto e roxo, com slides, quiz romântico e contador de dias.

Como usar
- Coloque suas fotos em `assets/images/` com nomes `slide1.jpg`, `slide2.jpg`, `slide3.jpg`.
- Abra `index.html` localmente para testar.
- Para adicionar música de fundo usando o YouTube, o botão "Reproduzir / Pausar" insere o player escondido (navegadores podem bloquear autoplay).

Hospedagem no GitHub Pages
1. Crie um repositório no GitHub e envie todos os arquivos.
2. Vá em Settings → Pages → Branch: `main` → salvar. O site ficará disponível em `https://<seu-usuario>.github.io/<repo>`.

Personalização rápida
- Edite o poema em `index.html` no elemento `#poema-text`.
- Atualize as perguntas do quiz em `script.js` no array `quizData`.
- O contador de dias é calculado automaticamente a partir de 27/07/2024.

Próximos passos que posso fazer pra você:
- Ajustar design responsivo e animações extras
- Gerar imagens otimizadas e ícones
- Fazer deploy automático no GitHub via workflow
