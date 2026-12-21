/* ============================================================
   DADOS CENTRAIS — edite tudo aqui num único lugar.
   Fonte: Behance (behance.net/okamihere) + CV publicado no Behance.
   ============================================================ */
window.SITE = {
  /* Disponibilidade segundo o perfil do Behance: "Available for Freelance & Fulltime" */
  availability: "available",
  location: "Brasil",

  /* Contatos reais (CV/Behance). Campo vazio = link oculto. */
  contact: {
    email: "okamihere@outlook.com",
    whatsapp: "5514997514876",
    behance: "https://www.behance.net/okamihere",
    github: "https://github.com/OkamiHere",
    site: "https://okamihere.neocities.org",
    instagram: "https://www.instagram.com/okamihere"
  },

  /* Ferramentas conforme os SOFTWARES do CV. */
  tools: ["Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects", "Adobe Premiere", "Adobe XD", "Figma", "Blender", "Krita", "Canva", "Visual Studio Code"],

  /* Habilidades técnicas (HARD SKILLS do CV) e idiomas. */
  hardSkills: ["HTML", "CSS", "JavaScript", "WordPress", "UI/UX"],
  languages: [
    { name: { pt: "Português", en: "Portuguese" }, level: { pt: "Nativo", en: "Native" } },
    { name: { pt: "Inglês", en: "English" }, level: { pt: "Intermediário (B2)", en: "Intermediate (B2)" } },
    { name: { pt: "Espanhol", en: "Spanish" }, level: { pt: "Intermediário (B1)", en: "Intermediate (B1)" } }
  ],

  /* Experiência profissional (CV). */
  experience: [
    {
      role: { pt: "Desenvolvedor Front-End, Designer Gráfico e Suporte Técnico Web", en: "Front-End Developer, Graphic Designer & Web Technical Support" },
      company: "Solutudo",
      period: "2021–2022 / out. 2024 – dez. 2024",
      bullets: {
        pt: ["Desenvolvimento de mais de 100 sites e landing pages em sistema proprietário inspirado no WordPress.",
             "Criação de logotipos, banners e peças gráficas para campanhas de clientes e materiais digitais.",
             "Suporte técnico relacionado à hospedagem de sites, e-mails corporativos e gestão de conteúdo.",
             "Desenvolvimento de relatórios gráficos para apresentação de resultados aos clientes parceiros."],
        en: ["Development of 100+ websites and landing pages in a proprietary system inspired by WordPress.",
             "Creation of logos, banners and graphic pieces for client campaigns and digital materials.",
             "Technical support for website hosting, corporate e-mail and content management.",
             "Development of graphic reports presenting results to partner clients."]
      }
    },
    {
      role: { pt: "Designer Freelancer — Desenvolvimento Web, Identidades Visuais e Social Media", en: "Freelance Designer — Web Development, Visual Identities & Social Media" },
      company: "",
      period: "2022 – atual",
      bullets: {
        pt: ["Criação de identidades visuais e logotipos para marcas e projetos diversos.",
             "Desenvolvimento de landing pages e implementação de sites front-end a partir de layout pronto (UI/UX do Figma).",
             "Produção de conteúdo visual (vídeos curtos, artes e thumbnails) para redes sociais e criadores de conteúdo."],
        en: ["Creation of visual identities and logos for various brands and projects.",
             "Landing page development and front-end implementation from ready layouts (Figma UI/UX).",
             "Production of visual content (short videos, artwork and thumbnails) for social media and content creators."]
      }
    }
  ],

  /* Projetos reais: Behance + renders pessoais (Instagram / F:\DZN\Blender\Pessoal). */
  projects: [
    {
      id: "agua-mar", image: "assets/projects/agua-mar.jpg",
      images: ["assets/projects/agua-mar.jpg", "assets/projects/agua-icon.jpg", "assets/projects/agua-cueio.jpg"],
      instagram: "https://www.instagram.com/okamihere",
      category: { pt: "Render 3D", en: "3D render" },
      title: { pt: "Água-mar — cabeça d'água", en: "Sea water — water head" },
      desc: {
        pt: "Render pessoal no Blender: minha coelhinha diante de um mar azul impossível, sob um sol-esfera. Publicado no Instagram (@okamihere).",
        en: "Personal Blender render: my little bunny facing an impossible blue sea under a sphere-sun. Published on Instagram (@okamihere)."
      },
      tools: ["Blender"]
    },
    {
      id: "okami-texto3d", image: "assets/projects/okami-texto1.jpg",
      images: ["assets/projects/okami-texto1.jpg", "assets/projects/okami-texto2.jpg"],
      category: { pt: "Render 3D · Tipografia", en: "3D render · Typography" },
      title: { pt: "Okami — texto 3D cromado", en: "Okami — chrome 3D lettering" },
      desc: {
        pt: "O nome em texto 3D cromado com luz roxa e reflexos neon — estudo de material, tipografia e iluminação no Blender, em duas variações.",
        en: "My name in chrome 3D lettering with purple light and neon reflections — a Blender study of material, typography and lighting, in two variations."
      },
      tools: ["Blender"]
    },
    {
      id: "camada-perdida", image: "assets/projects/camada-banner.jpg",
      images: ["assets/projects/camada-banner.jpg", "assets/projects/camada-tv.jpg", "assets/projects/camada-neon.jpg"],
      category: { pt: "Modelagem 3D", en: "3D modelling" },
      title: { pt: "Camada Perdida", en: "Camada Perdida" },
      desc: {
        pt: "Projeto pessoal: TV de tubo modelada no Blender com tela de terminal verde ('memórias / arquivos / internet ainda existe_'), banner e render. O modelo .glb original pode ser girado no visualizador 3D abaixo.",
        en: "Personal project: a CRT TV modelled in Blender with a green terminal screen ('memórias / arquivos / internet ainda existe_'), banner and render. The original .glb model can be rotated in the 3D viewer below."
      },
      tools: ["Blender"],
      has3d: true, model: "assets/modelo-tv.glb"
    },
    {
      id: "bottons-ace", image: "assets/projects/ace-botoes.jpg",
      images: ["assets/projects/ace-botoes.jpg", "assets/projects/ace-post2.jpg", "assets/projects/ace-post3.jpg"],
      instagram: "https://www.instagram.com/okamihere",
      category: { pt: "Modelagem 3D", en: "3D modelling" },
      title: { pt: "Bottons do Ace", en: "Bottons do Ace" },
      desc: {
        pt: "Série de bottons (pins) 3D com rostos expressivos em relevo e acabamento metalizado, modelados e renderizados no Blender e publicados em série no Instagram.",
        en: "A series of 3D button pins with expressive embossed faces and a metallic finish, modelled and rendered in Blender and published as a series on Instagram."
      },
      tools: ["Blender"]
    },
    {
      id: "logo-discord", image: "assets/projects/logo-discord.jpg",
      images: ["assets/projects/logo-discord.jpg"],
      category: { pt: "Logo 3D · Branding", en: "3D logo · Branding" },
      title: { pt: "Logo 3D — Loja Discord", en: "3D logo — Discord store" },
      desc: {
        pt: "Logo de lobo em 3D com brilho neon verde e vermelho para loja no Discord — modelagem, material e iluminação no Blender.",
        en: "A wolf logo in 3D with green and red neon glow for a Discord store — modelling, materials and lighting in Blender."
      },
      tools: ["Blender"]
    },
    {
      id: "echotera", image: "assets/projects/echotera.jpg", images: ["assets/projects/echotera.jpg"],
      behance: "https://www.behance.net/gallery/245859491/ECHOTERA-UI-Website",
      category: { pt: "UI/UX · Web Design", en: "UI/UX · Web Design" },
      title: { pt: "ECHOTERA — UI Website", en: "ECHOTERA — UI Website" },
      desc: {
        pt: "Interface de website minimalista, com referências da natureza e tipografia como elemento de composição. Projetada no Figma com apoio do Photoshop.",
        en: "Minimalist website interface drawing on nature, with typography as a compositional element. Designed in Figma with Photoshop support."
      },
      tools: ["Figma", "Adobe Photoshop"]
    },
    {
      id: "evolui", image: "assets/projects/evolui.jpg", images: ["assets/projects/evolui.jpg"],
      behance: "https://www.behance.net/gallery/201212561/Web-Front-End-Evolui-Contabilidade",
      category: { pt: "Web Front-End", en: "Web Front-End" },
      title: { pt: "Web Front-End | Evolui Contabilidade", en: "Web Front-End | Evolui Contabilidade" },
      desc: {
        pt: "Site front-end para escritório de contabilidade, pensado para desktop e mobile. Implementação com HTML, CSS, JavaScript e Bootstrap, a partir de design em Figma e Photoshop.",
        en: "Front-end website for an accounting firm, designed for desktop and mobile. Built with HTML, CSS, JavaScript and Bootstrap from a Figma/Photoshop design."
      },
      tools: ["Figma", "Adobe Photoshop", "HTML", "CSS", "JavaScript", "Bootstrap"]
    },
    {
      id: "music-player", image: "assets/projects/music-player.jpg", images: ["assets/projects/music-player.jpg"],
      behance: "https://www.behance.net/gallery/222749917/Music-Player-First-UI-Design-(2021)",
      category: { pt: "UI/UX · App Design", en: "UI/UX · App Design" },
      title: { pt: "Music Player – First UI Design (2021)", en: "Music Player – First UI Design (2021)" },
      desc: {
        pt: "Primeiro projeto de UI/UX: interface de player de música para aplicativo mobile, desenhada no Figma em 2021. O arquivo do projeto foi disponibilizado como asset no Behance.",
        en: "First UI/UX project: a music player interface for a mobile app, designed in Figma in 2021. The project file was published as an asset on Behance."
      },
      tools: ["Figma"]
    },
    {
      id: "cv", image: "assets/projects/cv.jpg", images: ["assets/projects/cv.jpg"],
      behance: "https://www.behance.net/gallery/224733297/Curriculo-Criativo-Designer-Front-End",
      category: { pt: "Design gráfico · Currículo", en: "Graphic design · Resume" },
      title: { pt: "Currículo Criativo — Designer & Front-End", en: "Creative Resume — Designer & Front-End" },
      desc: {
        pt: "Currículo em formato visual, criado no Illustrator: apresentação, experiências, ferramentas, habilidades e contato reunidos numa única página. É também a origem do retrato usado na seção Sobre deste site.",
        en: "A résumé in visual format, created in Illustrator: presentation, experience, tools, skills and contact on a single page. It is also the source of the portrait used in this site's About section."
      },
      tools: ["Adobe Illustrator"]
    }
  ],

  /* Experimentos: templates autorais de banner para YouTube, publicados no Behance. */
  experiments: [
    { id: "exp-shinobu", image: "assets/projects/shinobu.jpg", kind: "template",
      behance: "https://www.behance.net/gallery/201460251/Shinobu-Kocho-YouTube-Banner-Template",
      title: { pt: "Shinobu Kochō | YouTube Banner Template", en: "Shinobu Kochō | YouTube Banner Template" },
      note: { pt: "Template de banner para YouTube com modelagem/render no Blender 3D e composição no Photoshop.", en: "YouTube banner template combining Blender 3D modelling/rendering with Photoshop composition." },
      tools: ["Adobe Photoshop", "Blender"] },
    { id: "exp-omori", image: "assets/projects/omori.jpg", kind: "template",
      behance: "https://www.behance.net/gallery/201809905/Omori-YouTube-Banner-Template",
      title: { pt: "Omori | YouTube Banner Template", en: "Omori | YouTube Banner Template" },
      note: { pt: "Template de banner para YouTube inspirado no universo do jogo Omori, composto no Photoshop.", en: "YouTube banner template inspired by the game Omori's universe, composed in Photoshop." },
      tools: ["Adobe Photoshop"] },
    { id: "exp-okami", image: "assets/projects/okami-banner.jpg", kind: "template",
      behance: "https://www.behance.net/gallery/200974197/Okami-YouTube-Banner-Template",
      title: { pt: "Okami | YouTube Banner Template", en: "Okami | YouTube Banner Template" },
      note: { pt: "Template de banner para YouTube com identidade visual temática de jogo, criado no Photoshop.", en: "YouTube banner template with game-themed visual identity, created in Photoshop." },
      tools: ["Adobe Photoshop"] }
  ]
};
