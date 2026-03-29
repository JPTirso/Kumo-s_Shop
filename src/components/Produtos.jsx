// function Produtos ({produtosP}){
//     return <div>
//         {produtosP.map((produto) =>
//         <article key={produto.id}>
//           <h2 > {produto.nome} </h2>
//           <h3> {produto.descricao} </h3>
//           <p> {produto.preco} </p>
//           <button> Adicionar ao Carrinho </button>
//           <button> Ver detalhes </button>
//         </article>
//         )}
//       </div>
// }

function Produtos({ produtosP, onAddItemClickP }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {produtosP.map((produto) => (
            <article
              key={produto.id}
              className="group relative bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-slate-400/50 transition-all duration-500 hover:-translate-y-2 border border-slate-200/60 overflow-hidden"
            >
              <div className="p-6 lg:p-8">
                <h2 className="text-xl lg:text-2xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-slate-700 transition-colors duration-300">
                  {produto.nome}
                </h2>

                <p className="text-slate-600 text-sm lg:text-base mb-6 line-clamp-3 leading-relaxed">
                  {produto.descricao}
                </p>
                <div className="mb-6">
                  <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                    R$ {produto.preco}
                  </div>
                </div>
                <div className="space-y-3 sm:space-y-0 sm:space-x-3 sm:flex">
                  <button
                    onClick={() => onAddItemClickP(produto.id)}
                    className="flex-1 bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg hover:shadow-xl hover:from-slate-800 hover:to-slate-950 focus:outline-none focus:ring-4 focus:ring-slate-300 transition-all duration-300 text-base hover:-translate-y-0.5"
                  >
                    🛒 Carrinho
                  </button>
                  <button className="flex-1 bg-white/80 border-2 border-slate-300 text-slate-700 font-semibold py-3 px-6 rounded-2xl hover:bg-slate-50 hover:border-slate-400 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-200 transition-all duration-300 text-base shadow-md hover:shadow-lg">
                    👁️ Detalhes
                  </button>
                </div>
              </div>
              <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -rotate-2 scale-x-150 origin-center opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500" />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Produtos;
