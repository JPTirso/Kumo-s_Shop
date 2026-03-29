// function Footer() {
//  return <footer>
//      <h6>&copy; Copyright 2025</h6>
// </footer>
// }

function Footer() {
  return (
    <footer className="bg-gradient-to-t from-slate-900 to-slate-800 text-white border-t border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-400 to-slate-500 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">⚽</span>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-slate-300 to-white bg-clip-text text-transparent">
                  Loja Slate
                </h3>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md">
              Sua loja premium com os melhores produtos e design elegante.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-slate-200 mb-6">
              Links Úteis
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200 block py-1"
                >
                  Produtos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200 block py-1"
                >
                  Sobre Nós
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200 block py-1"
                >
                  Contato
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200 block py-1"
                >
                  Política
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-slate-200 mb-6">
              Contato
            </h4>
            <div className="space-y-3 text-slate-400">
              <p>📧 contato@lojaslate.com</p>
              <p>📱 (11) 99999-9999</p>
              <p>📍 Rua Slate, 123 - SP</p>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700/50 mt-12 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            © 2024 Loja Slate. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
