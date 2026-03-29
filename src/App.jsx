import { useState } from "react";
import Produtos from "./components/Produtos";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [produtosV, setProdutosV] = useState([
    {
      id: 0,
      nome: "Bola",
      descricao: "É redonda",
      preco: 500.0,
    },
    {
      id: 1,
      nome: "Bola 2",
      descricao: "É redonda 2",
      preco: 500.01,
    },
    {
      id: 2,
      nome: "Bola 3",
      descricao: "É redonda 3",
      preco: 500.02,
    },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 antialiased">
      <Header produtosP={produtosV} />
      <main className="flex-1 pt-20 pb-16">
        <Produtos produtosP={produtosV} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
