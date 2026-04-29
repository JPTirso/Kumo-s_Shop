import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState, useRef, useEffect } from "react";

function AddProduto() {
  const contador = useRef(JSON.parse(localStorage.getItem("id_contador")) || 3 );

  const [produtosV, setProdutosV] = useState(() => {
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
  useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtosV));
    localStorage.setItem("id_contador", JSON.stringify(contador.current));
  }, [produtosV]);
  const [produtosCarrinhoV] = useState(() => {
    const data = localStorage.getItem("produtoscarrinho");
    return data ? JSON.parse(data) : [];
  });
  const nomeProduto = useRef();
  const descricaoProduto = useRef();
  const precoProduto = useRef();
  function addproduto(nome, descricao, preco) {
    contador.current = contador.current + 1;
    const novoProduto = {
      id: contador.current,
      nome: nome,
      descricao: descricao,
      preco: preco,
    };
    setProdutosV([...produtosV, novoProduto]);
  }
  return (
    <>
      <Header produtosP={produtosV} produtosCarrinhoP={produtosCarrinhoV} />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Spacer invisível para header fixo */}
        <div className="h-4 lg:h-6" />

        <div className="max-w-2xl mx-auto">
          {/* Header do Form */}
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
              Adicionar Produto
            </h2>
            <p className="text-xl text-slate-600 max-w-md mx-auto leading-relaxed">
              Preencha os campos abaixo para cadastrar seu novo produto
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-200/60 p-8 lg:p-12">
            <form className="space-y-8">
              {/* Nome */}
              <div className="space-y-3">
                <label className="text-lg font-semibold text-slate-900 block mb-2">
                  Nome do Produto
                </label>
                <input
                  type="text"
                  placeholder="Ex: Bola de Futebol Premium"
                  className="w-full px-5 py-4 text-lg border-2 border-slate-300 rounded-2xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-slate-200 focus:border-slate-400 transition-all duration-300 shadow-lg hover:shadow-xl text-slate-900 placeholder-slate-500"
                  ref={nomeProduto}
                />
              </div>

              {/* Descrição */}
              <div className="space-y-3">
                <label className="text-lg font-semibold text-slate-900 block mb-2">
                  Descrição
                </label>
                <textarea
                  rows="4"
                  placeholder="Descreva as características do seu produto..."
                  className="w-full px-5 py-4 text-lg border-2 border-slate-300 rounded-2xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-slate-200 focus:border-slate-400 transition-all duration-300 shadow-lg hover:shadow-xl resize-vertical text-slate-900 placeholder-slate-500"
                  ref={descricaoProduto}
                />
              </div>

              {/* Preço */}
              <div className="space-y-3">
                <label className="text-lg font-semibold text-slate-900 block mb-2">
                  Preço (R$)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-700 pointer-events-none">
                    R$
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    className="w-full pl-12 pr-5 py-4 text-lg border-2 border-slate-300 rounded-2xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-slate-200 focus:border-slate-400 transition-all duration-300 shadow-lg hover:shadow-xl text-slate-900 placeholder-slate-500"
                    ref={precoProduto}
                  />
                </div>
              </div>

              {/* Botões */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  className="flex-1 bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 text-white font-semibold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl hover:from-slate-800 hover:to-slate-950 focus:outline-none focus:ring-4 focus:ring-slate-300 transition-all duration-300 text-lg hover:-translate-y-1"
                  onClick={() =>
                    addproduto(
                      nomeProduto.current.value,
                      descricaoProduto.current.value,
                      precoProduto.current.value,
                    )
                  }
                >
                  ✅ Adicionar Produto
                </button>
                <button className="flex-1 bg-white/80 border-2 border-slate-300 text-slate-700 font-semibold py-5 px-8 rounded-2xl hover:bg-slate-50 hover:border-slate-400 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-200 transition-all duration-300 text-lg shadow-lg hover:shadow-xl">
                  🔄 Limpar
                </button>
              </div>
            </form>
          </div>

          {/* Stats */}
          {/* <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 hover:shadow-xl transition-all duration-300">
        <div className="text-3xl font-bold text-slate-700 mb-2">0</div>
        <div className="text-sm text-slate-600 font-medium uppercase tracking-wide">Produtos Adicionados</div>
      </div>
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 hover:shadow-xl transition-all duration-300">
        <div className="text-3xl font-bold text-slate-700 mb-2">R$ 0,00</div>
        <div className="text-sm text-slate-600 font-medium uppercase tracking-wide">Total Estoque</div>
      </div>
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 hover:shadow-xl transition-all duration-300">
        <div className="text-3xl font-bold text-emerald-600 mb-2">100%</div>
        <div className="text-sm text-slate-600 font-medium uppercase tracking-wide">Cadastro Completo</div>
      </div>
    </div> */}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default AddProduto;
