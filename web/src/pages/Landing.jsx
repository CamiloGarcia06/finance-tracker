import { Link } from 'react-router-dom';
import {
  Smartphone,
  TrendingUp,
  Shield,
  BarChart3,
  Tag,
  Laptop,
  UserPlus,
  Sparkles,
  ArrowRight,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';

const features = [
  {
    icon: Smartphone,
    title: 'Lectura automática de SMS',
    description: 'Lee tus SMS bancarios automáticamente. Sin necesidad de ingresar datos manualmente.',
  },
  {
    icon: TrendingUp,
    title: 'Balance en tiempo real',
    description: 'Conoce tu balance actualizado. Visualiza ingresos y gastos al instante.',
  },
  {
    icon: Shield,
    title: '100% Seguro',
    description: 'Tus datos están protegidos con encriptación y autenticación robusta.',
  },
  {
    icon: BarChart3,
    title: 'Estadísticas inteligentes',
    description: 'Gráficos y reportes detallados para entender hacia dónde va tu dinero.',
  },
  {
    icon: Tag,
    title: 'Categorización automática',
    description: 'Categorías automáticas que organizan tus gastos sin esfuerzo.',
  },
  {
    icon: Laptop,
    title: 'Multi-dispositivo',
    description: 'Accede desde cualquier lugar. Web y móvil sincronizados en tiempo real.',
  },
];

const steps = [
  {
    number: '1',
    icon: UserPlus,
    title: 'Regístrate',
    description: 'Crea tu cuenta gratis en segundos. Solo necesitas un email.',
  },
  {
    number: '2',
    icon: Smartphone,
    title: 'Conecta tu móvil',
    description: 'Instala la app en tu Android y da permisos para leer SMS bancarios.',
  },
  {
    number: '3',
    icon: Sparkles,
    title: 'Relájate',
    description: 'Todo se registra automáticamente. Revisa tu dashboard cuando quieras.',
  },
];

export default function Landing() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center gradient-primary overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary-500/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div className="animate-fadeIn">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                Gestiona tus finanzas{' '}
                <span className="text-accent-300">de forma automática</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-lg leading-relaxed">
                Finance Tracker lee tus SMS bancarios y organiza tu dinero automáticamente.
                Sin esfuerzo, con inteligencia.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to={ROUTES.REGISTER}>
                  <button className="inline-flex items-center justify-center gap-2 rounded-lg font-semibold px-6 py-3 text-lg bg-white text-primary-700 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98]">
                    Comenzar gratis
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </Link>
                <a href="#features">
                  <button className="inline-flex items-center justify-center gap-2 rounded-lg font-semibold px-6 py-3 text-lg text-white border-2 border-white/30 hover:bg-white/15 transition-all duration-200 active:scale-[0.98]">
                    Conocer más
                  </button>
                </a>
              </div>
              {/* Stats */}
              <div className="mt-12 flex gap-8">
                {[
                  { label: 'Usuarios', value: '1,000+' },
                  { label: 'Transacciones', value: '50K+' },
                  { label: 'Seguro', value: '100%' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-white/50">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard mockup */}
            <div className="hidden lg:block animate-slideUp">
              <div className="relative">
                {/* Main card */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-white/60 text-sm">Balance total</p>
                      <p className="text-3xl font-bold text-white">$2,450,000</p>
                    </div>
                    <div className="h-12 w-12 rounded-xl bg-accent-500/20 flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-accent-300" />
                    </div>
                  </div>

                  {/* Mini transactions */}
                  <div className="space-y-3">
                    {[
                      { name: 'Nómina Empresa', amount: '+$3,500,000', type: 'income' },
                      { name: 'Supermercado Éxito', amount: '-$185,000', type: 'expense' },
                      { name: 'Transferencia recibida', amount: '+$200,000', type: 'income' },
                    ].map((tx) => (
                      <div
                        key={tx.name}
                        className="flex items-center justify-between bg-white/5 rounded-lg p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                              tx.type === 'income'
                                ? 'bg-green-500/20'
                                : 'bg-red-500/20'
                            }`}
                          >
                            {tx.type === 'income' ? (
                              <ArrowUpRight className="h-4 w-4 text-green-400" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4 text-red-400" />
                            )}
                          </div>
                          <p className="text-sm text-white/80">{tx.name}</p>
                        </div>
                        <p
                          className={`text-sm font-semibold ${
                            tx.type === 'income' ? 'text-green-400' : 'text-red-400'
                          }`}
                        >
                          {tx.amount}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating card */}
                <div className="absolute -bottom-14 -left-6 bg-white rounded-xl shadow-hover p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-success-50 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-success-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Este mes</p>
                      <p className="text-sm font-semibold text-success-600">+12.5%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
              Características
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Todo lo que necesitas para gestionar tu dinero
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Herramientas poderosas para tomar control total de tus finanzas personales.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl p-6 shadow-card border border-gray-100
                  hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5">
                  <feature.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
              Cómo funciona
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Tan simple como 1, 2, 3
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Comienza a gestionar tus finanzas en minutos, no en horas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="h-20 w-20 rounded-2xl bg-primary-50 flex items-center justify-center">
                    <step.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-primary-600 text-white text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-secondary-500/10 blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            ¿Listo para tomar control de tus finanzas?
          </h2>
          <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
            Únete a miles de usuarios que ya gestionan su dinero de forma inteligente y automática.
          </p>
          <div className="mt-10">
            <Link to={ROUTES.REGISTER}>
              <button className="inline-flex items-center justify-center gap-2 rounded-lg font-semibold px-6 py-3 text-lg bg-white text-primary-700 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98]">
                Comenzar ahora
                <ArrowRight className="h-5 w-5" />
              </button>
            </Link>
            <p className="mt-4 text-sm text-white/50">
              Gratis para siempre. No requiere tarjeta de crédito.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
