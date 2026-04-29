import { Link } from "react-router";

// function Header({produtosCarrinhoP}) {
  //     return <nav>
  //         <ul>
  //             <li><a href="index.html"> Home </a></li>
  //             <li><a href=""></a></li>
  //             <li><a href=""></a></li>
  //             <li><a href=""></a></li>
  //         </ul>
  //     </nav>
// }
  function Header({produtosCarrinhoP }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/60 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">☁️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-900 bg-clip-text text-transparent">
                Kumos's Shop
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                Qualidade acima de tudo
              </p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-lg font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 py-2 border-b-2 border-transparent hover:border-slate-300"
            >
              Produtos
            </Link>
            <Link
              to="/addproduto"
              className="text-lg font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 py-2 border-b-2 border-transparent hover:border-slate-300"
            >
              Adicionar
            </Link>
            <Link
              to = ""
              className="text-lg font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 py-2 border-b-2 border-transparent hover:border-slate-300"
            >
              Sobre
            </Link>
            <Link
              to=""
              className="text-lg font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 py-2 border-b-2 border-transparent hover:border-slate-300"
            >
              Contato
            </Link>
          </nav>
          <button className="bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 text-white px-6 py-2 rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:from-slate-800 hover:to-slate-950 transition-all duration-300 text-sm">
            Carrinho ({produtosCarrinhoP.length})
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
