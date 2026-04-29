import { useState, useEffect } from "react";
import Produtos from "./components/Produtos";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [produtosV] = useState(() => {
    const data = localStorage.getItem("produtos");
    return data
      ? JSON.parse(data)
      : [
          { id: 0, nome: "Bola", descricao: "É redonda", preco: 500.0 },
          { id: 1, nome: "Bola 2", descricao: "É redonda 2", preco: 500.01 },
          { id: 2, nome: "Bola 3", descricao: "É redonda 3", preco: 500.02 },
          { id: 3, nome: "Bola 4", descricao: "É redonda 4", preco: 500.03 },
        ];
  });

  const [produtosCarrinhoV, setProdutosCarrinhoV] = useState(() => {
    const data = localStorage.getItem("produtoscarrinho");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    (localStorage.setItem("produtos", JSON.stringify(produtosV)),
      localStorage.setItem(
        "produtoscarrinho",
        JSON.stringify(produtosCarrinhoV),
      ));
  }, [produtosV, produtosCarrinhoV]);

  function onAddItemClick(idproduto_clicked) {
    if (produtosCarrinhoV.find((idcarrinho) => idcarrinho.id == idproduto_clicked)){
     return alert("Produto ja adicionado")
    }
    const produtoCarrinho = produtosV.find(
      (produto) => produto.id == idproduto_clicked,
    );
     setProdutosCarrinhoV([...produtosCarrinhoV, produtoCarrinho]);
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 antialiased">
      <Header produtosP={produtosV} produtosCarrinhoP={produtosCarrinhoV} />
      <main className="flex-1 pt-20 pb-16">
        <Produtos produtosP={produtosV} onAddItemClickP={onAddItemClick} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
