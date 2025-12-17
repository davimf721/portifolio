export type Project = {
  name: string;
  description: string;
  stack: string[];
  url: string;
};

export const projects: Project[] = [
  {
    name: "KGet",
    description:
      "Um programa de download moderno, leve e versátil, escrito em Rust, para downloads de arquivos rápidos e confiáveis ​​via linha de comando (CLI) e interface gráfica do usuário (GUI).",
    stack: ["Rust", "CLI", "GUI"],
    url: "https://github.com/davimf721/KGet",
  },
  {
    name: "Kelps-Blog",
    description:
      "Kelps Blog é uma plataforma moderna de blog desenvolvida em PHP e PostgreSQL, que permite aos usuários criar, editar e gerenciar conteúdo com suporte completo a Markdown. O sistema oferece uma interface elegante e responsiva, projetada para uma experiência de escrita e leitura agradável.",
    stack: ["PHP", "PostgreSQL", "Markdown"],
    url: "https://github.com/davimf721/Kelps-Blog",
  },
];
