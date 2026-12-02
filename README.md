# Meu Treino (Web App / PWA)

Aplicativo mobile-first para acompanhamento de treino de academia, controle de cargas e cronômetro de descanso.

## Arquivos da pasta
- `index.html` — Estrutura principal da página e metadados de app para iOS/PWA.
- `styles.css` — Estilos responsivos com suporte a tema claro/escuro e `safe-area` do iPhone.
- `app.js` — Lógica dos treinos (Seg a Sáb), registro de séries, último peso usado, timer automático de descanso e cronômetro total da sessão.
- `manifest.json` — Configuração para instalação na Tela de Início em tela cheia (`standalone`).
- `icon.svg` — Ícone do aplicativo.

## Como publicar no GitHub Pages
1. Crie um repositório no GitHub e envie todos os arquivos desta pasta na raiz do repositório.
2. Acesse **Settings > Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `main` e pasta `/ (root)` e clique em **Save**.
4. Abra o link gerado no **Safari** do iPhone e toque em **Compartilhar > Adicionar à Tela de Início**.
