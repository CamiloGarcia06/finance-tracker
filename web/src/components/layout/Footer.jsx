import { Wallet } from 'lucide-react';

const footerLinks = {
  Producto: ['Características', 'Precios', 'Seguridad', 'FAQ'],
  Compañía: ['Sobre nosotros', 'Blog', 'Contacto'],
  Legal: ['Privacidad', 'Términos', 'Cookies'],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Wallet className="h-6 w-6 text-primary-400" />
              <span className="text-lg font-bold">Finance Tracker</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Gestiona tus finanzas de forma automática. Lee tus SMS bancarios y organiza tu dinero.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Finance Tracker. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Privacidad
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
