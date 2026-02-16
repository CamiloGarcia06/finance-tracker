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
    title: 'Lectura automatica de SMS',
    description:
      'Detecta y procesa transacciones desde tus mensajes bancarios sin intervencion manual.',
  },
  {
    icon: TrendingUp,
    title: 'Balance actualizado',
    description:
      'Visualiza tu saldo actual y proyecciones futuras en tiempo real.',
  },
  {
    icon: Shield,
    title: 'Seguridad garantizada',
    description:
      'Encriptacion de extremo a extremo. Tus datos nunca salen de tu dispositivo.',
  },
  {
    icon: BarChart3,
    title: 'Graficos detallados',
    description:
      'Reportes visuales que te ayudan a entender tus patrones de gasto.',
  },
  {
    icon: Tag,
    title: 'Categorias automaticas',
    description:
      'Inteligencia artificial que organiza tus gastos sin esfuerzo.',
  },
  {
    icon: Laptop,
    title: 'Accede desde cualquier lugar',
    description: 'Sincronizacion entre tu movil Android y la web.',
  },
];

const steps = [
  {
    number: '1',
    icon: UserPlus,
    title: 'Crea tu cuenta',
    description: 'Registro rapido y seguro en menos de 2 minutos.',
  },
  {
    number: '2',
    icon: Smartphone,
    title: 'Instala la app',
    description: 'Descarga la app Android y autoriza lectura de SMS.',
  },
  {
    number: '3',
    icon: Sparkles,
    title: 'Todo automatico',
    description: 'Tus transacciones se registran solas. Enfocate en ahorrar.',
  },
];

export default function Landing() {
  return (
    <Layout>
      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center gradient-primary overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-secondary/5 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Column */}
            <div className="animate-fadeIn">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                Gestiona tus finanzas{' '}
                <span className="text-secondary-200">
                  de forma automatica
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-lg leading-relaxed">
                Finance Tracker lee tus SMS bancarios y organiza tu dinero
                automaticamente. Sin esfuerzo, con inteligencia.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to={ROUTES.REGISTER}>
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-white !text-primary hover:bg-gray-100 shadow-lg hover:shadow-xl"
                  >
                    Comenzar gratis
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <a href="#features">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="text-white border border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    Conocer mas
                  </Button>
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
                    <p className="text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="text-sm text-white/50">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Mockup */}
            <div className="hidden lg:block animate-slideUp">
              <div className="relative">
                {/* Main card */}
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-white/60 text-sm">Balance total</p>
                      <p className="text-3xl font-bold text-white">
                        $2,450,000
                      </p>
                    </div>
                    <div className="h-12 w-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-secondary-200" />
                    </div>
                  </div>

                  {/* Mini transactions */}
                  <div className="space-y-3">
                    {[
                      {
                        name: 'Nomina Empresa',
                        amount: '+$3,500,000',
                        type: 'income',
                      },
                      {
                        name: 'Supermercado Exito',
                        amount: '-$185,000',
                        type: 'expense',
                      },
                      {
                        name: 'Transferencia recibida',
                        amount: '+$200,000',
                        type: 'income',
                      },
                    ].map((tx) => (
                      <div
                        key={tx.name}
                        className="flex items-center justify-between bg-white/5 rounded-lg p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                              tx.type === 'income'
                                ? 'bg-success/20'
                                : 'bg-error/20'
                            }`}
                          >
                            {tx.type === 'income' ? (
                              <ArrowUpRight className="h-4 w-4 text-success-300" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4 text-error-300" />
                            )}
                          </div>
                          <p className="text-sm text-white/80">{tx.name}</p>
                        </div>
                        <p
                          className={`text-sm font-semibold ${
                            tx.type === 'income'
                              ? 'text-success-300'
                              : 'text-error-300'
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
                    <div className="h-10 w-10 rounded-lg bg-lightsuccess flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <p className="text-xs text-bodytext">Este mes</p>
                      <p className="text-sm font-semibold text-success">
                        +12.5%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              Caracteristicas
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark">
              Todo lo que necesitas para gestionar tu dinero
            </h2>
            <p className="mt-4 text-lg text-bodytext">
              Automatiza tu contabilidad personal con inteligencia artificial.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl p-6 shadow-card border border-border
                  hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-lightprimary flex items-center justify-center mb-5">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-bodytext leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how-it-works" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              Proceso
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark">
              Tan simple como 1, 2, 3
            </h2>
            <p className="mt-4 text-lg text-bodytext">
              Comienza a gestionar tus finanzas en minutos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {steps.map((step, idx) => (
              <div key={step.number} className="text-center relative">
                {/* Connector line (hidden on mobile) */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-border" />
                )}
                <div className="relative inline-flex flex-col items-center mb-6">
                  <div className="h-20 w-20 rounded-2xl bg-lightprimary flex items-center justify-center mb-3">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow-btn">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-dark mb-2">
                  {step.title}
                </h3>
                <p className="text-bodytext leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-20 lg:py-24 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Listo para tomar control de tus finanzas?
          </h2>
          <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
            Unete a miles de usuarios que ya confian en Finance Tracker.
          </p>
          <div className="mt-10">
            <Link to={ROUTES.REGISTER}>
              <Button
                variant="primary"
                size="lg"
                className="bg-white !text-primary hover:bg-gray-100 shadow-lg hover:shadow-xl"
              >
                Comenzar ahora
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <p className="mt-4 text-sm text-white/50">
              No requiere tarjeta de credito &bull; Gratis para siempre
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
