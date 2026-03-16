'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Avoidere hydration mismatch
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="backdrop-blur-md bg-slate-900/50 border-b border-purple-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">⬇️</span>
              </div>
              <span className="text-white font-bold text-xl">Itch.io Downloader</span>
            </div>
            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                  >
                    Dashboard
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 rounded-lg text-purple-300 hover:text-purple-100 transition-colors font-semibold"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <div className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 backdrop-blur">
                <p className="text-purple-300 text-sm font-semibold">🎮 Monitora i tuoi giochi preferiti</p>
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Monitora
              <span className="block bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                itch.io Automaticamente
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Ricevi notifiche Telegram ogni volta che vengono trovati i tuoi termini di ricerca su itch.io. 
              Setup in 2 minuti, monitoraggio 24/7.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              {!isLoggedIn ? (
                <>
                  <Link
                    href="/login"
                    className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:-translate-y-1"
                  >
                    Inizia Ora
                  </Link>
                  <a
                    href="#features"
                    className="px-8 py-4 rounded-lg border-2 border-purple-500 text-purple-300 font-bold text-lg hover:bg-purple-500/10 transition-all"
                  >
                    Scopri di Più
                  </a>
                </>
              ) : (
                <Link
                  href="/dashboard"
                  className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:-translate-y-1"
                >
                  Vai al Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Caratteristiche Principali</h2>
            <p className="text-gray-400 text-lg">Tutto quello che serve per monitorare itch.io</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔍',
                title: 'Ricerca Intelligente',
                description: 'Configura i tuoi termini di ricerca personali e ricevi alert solo su quello che ti interessa',
              },
              {
                icon: '📲',
                title: 'Notifiche Telegram',
                description: 'Ricevi messaggi istantanei su Telegram quando vengono trovati nuovi contenuti',
              },
              {
                icon: '⏰',
                title: 'Monitoraggio 24/7',
                description: 'Verifica automatica ogni giorno senza fare nulla - completamente passivo',
              },
              {
                icon: '🎯',
                title: 'Community Copies',
                description: 'Ricevi alert quando le copie gratuite di un gioco stanno per finire',
              },
              {
                icon: '🔐',
                title: 'Totalmente Privato',
                description: 'I tuoi dati rimangono sul tuo server - niente cloud di terzi',
              },
              {
                icon: '⚡',
                title: 'Setup Rapido',
                description: 'Configurazione in pochi minuti, nessuna conoscenza tecnica richiesta',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/5 group-hover:to-pink-600/5 rounded-2xl transition-all duration-300"></div>

                <div className="relative">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Come Funziona</h2>
            <p className="text-gray-400 text-lg">3 semplici step</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '1',
                title: 'Crea Account',
                description: 'Accedi e crea il tuo account',
                icon: '👤',
              },
              {
                number: '2',
                title: 'Aggiungi Link',
                description: 'Aggiungi i link itch.io che vuoi monitorare e i tuoi termini di ricerca',
                icon: '🔗',
              },
              {
                number: '3',
                title: 'Ricevi Alert',
                description: 'Siedi e aspetta le notifiche Telegram - è tutto automatico!',
                icon: '🔔',
              },
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mb-6 text-3xl shadow-lg shadow-purple-500/50">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-center">{step.description}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/4 -right-4 w-8 h-1 bg-gradient-to-r from-purple-500 to-pink-600"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-10"></div>
            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 backdrop-blur-xl p-12 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Pronto a Iniziare?</h2>
              <p className="text-xl text-gray-300 mb-8">
                Crea il tuo account adesso e inizia a monitorare itch.io
              </p>
              {!isLoggedIn ? (
                <Link
                  href="/login"
                  className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:-translate-y-1"
                >
                  Accedi Ora
                </Link>
              ) : (
                <Link
                  href="/dashboard"
                  className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:-translate-y-1"
                >
                  Vai al Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 backdrop-blur-md bg-slate-900/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">⬇️</span>
              </div>
              <span className="text-white font-bold">Itch.io Downloader</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2026 Itch.io Downloader. Costruito con ❤️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
