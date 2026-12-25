# 🎄 Christmas Magic

Uma experiência interativa de Natal feita com **HTML5**, **CSS3** e **JavaScript puro**.  
Abra os presentes, acenda as luzes, ouça a melodia natalina, solte fogos e compartilhe a magia do Natal!

---

## ✨ Funcionalidades

- **Árvore de Natal animada** com rotação 3D, estrela brilhante e 65 luzes piscantes
- **Neve caindo em tempo real** com Canvas 2D
- **Presente principal interativo** que abre e revela uma mensagem especial com partículas douradas
- **4 presentes surpresa**, cada um com uma mensagem diferente
- **Música natalina** gerada diretamente no navegador via **Web Audio API** (com botão ligar/desligar)
- **Fogos de artifício** em Canvas 2D
- **Compartilhamento rápido** com Web Share API, cópia automática do link (Clipboard API) e fallback via `prompt`
- **Contagem regressiva para o Natal** pronta no código *(atualmente comentada no `index.html` — basta descomentar para ativar)*
- **Layout responsivo** para celular e desktop, respeitando a preferência `prefers-reduced-motion`

---

## 🛠️ Tecnologias utilizadas

- **HTML5** (estrutura semântica e acessibilidade com `aria-label` e `aria-live`)
- **CSS3** (animações, efeitos de luz, responsividade)
- **JavaScript** (manipulação do DOM, Canvas 2D, Web Audio API, Web Share API)

---

## 📁 Estrutura do projeto

```text
christmas-magic/
├── index.html   # Estrutura da página e conteúdo
├── style.css    # Estilos, árvore 3D, animações e responsividade
├── script.js    # Luzes, presentes, neve, música, compartilhamento e fogos
└── README.md    # Documentação do projeto
```

---

## 🚀 Como executar localmente

1. Clone ou baixe este repositório:
   ```bash
   git clone https://github.com/<seu-usuario>/christmas-magic.git
   ```
2. Entre na pasta `christmas-magic` e abra o arquivo `index.html` no navegador.
   - Se estiver usando o **VS Code**, você também pode abrir com a extensão **Live Server** para recarregar automaticamente ao editar.

---

## 🌐 Como publicar no GitHub Pages

1. Suba os arquivos para um repositório público no GitHub (por exemplo, `christmas-magic`).
2. No repositório, vá em **Settings** → **Pages**.
3. Em **Build and deployment**, selecione a branch `main` e a pasta `/ (root)`.
4. Clique em **Save** e aguarde o link ser gerado.

> **Dica:** no GitHub Pages (HTTPS), os recursos de compartilhamento nativo e cópia automática de link funcionam em todos os navegadores compatíveis.

---

## ⏳ Como ativar a contagem regressiva

No arquivo `index.html`, remova os símbolos de comentário `<!--` e `-->` ao redor da seção `<section class="countdown-section">`. O `script.js` detecta automaticamente a seção e começa a contar até o próximo Natal.

---

## 👨‍💻 Autor

Desenvolvido por **Pablo** © 2026

> Projeto criado para celebrar a magia do Natal. ✦ Feliz Natal! ✦
