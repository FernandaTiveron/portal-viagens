export interface Destino {
  id: number;
  nome: string;
  imagem: string;
  descricao: string;
}

export const destinos: Destino[] = [
  { id: 1, nome: "Paris", imagem: "/imagens/paris.jpg", descricao: "Torre Eiffel, charme francês e gastronomia incrível." },
  { id: 2, nome: "Rio de Janeiro", imagem: "/imagens/rio.jpg", descricao: "Cristo Redentor, praias famosas e carnaval." },
  { id: 3, nome: "Nova York", imagem: "/imagens/ny.jpg", descricao: "Times Square, Estátua da Liberdade e vida urbana." },
  { id: 4, nome: "Tóquio", imagem: "/imagens/tokyo.jpg", descricao: "Templos antigos, arranha-céus modernos e tecnologia." },
];