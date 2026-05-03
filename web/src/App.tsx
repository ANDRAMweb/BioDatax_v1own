import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const location = useLocation()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Formulario enviado:', formData)
    alert('Mensaje enviado correctamente')
    setFormData({ name: '', email: '', message: '' })
  }

  // Ocultar navegación en login/register
  if (location.pathname === '/login' || location.pathname === '/register') {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAFCFD] font-[Poppins]">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-3">
              <img src="/icon.png" alt="BioDatax" className="h-10 w-10" />
              <span className="font-bold text-xl text-[#133254]">BioDatax</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-[#718096] hover:text-[#26C6DA] transition-colors">Inicio</a>
              <a href="#acerca" className="text-[#718096] hover:text-[#26C6DA] transition-colors">Acerca de</a>
              <a href="#caracteristicas" className="text-[#718096] hover:text-[#26C6DA] transition-colors">Características</a>
              <a href="#video" className="text-[#718096] hover:text-[#26C6DA] transition-colors">Video</a>
              <a href="#contacto" className="text-[#718096] hover:text-[#26C6DA] transition-colors">Contacto</a>
              <Link to="/login" className="text-[#133254] hover:text-[#26C6DA] transition-colors font-bold">Iniciar Sesión</Link>
              <Link to="/register" className="bg-[#26C6DA] text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-[#26C6DA]/30 font-bold">Descargar App</Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-[#133254]"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? 
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : 
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#inicio" className="block text-[#718096] hover:text-[#26C6DA] py-2">Inicio</a>
              <a href="#acerca" className="block text-[#718096] hover:text-[#26C6DA] py-2">Acerca de</a>
              <a href="#caracteristicas" className="block text-[#718096] hover:text-[#26C6DA] py-2">Características</a>
              <a href="#video" className="block text-[#718096] hover:text-[#26C6DA] py-2">Video</a>
              <a href="#contacto" className="block text-[#718096] hover:text-[#26C6DA] py-2">Contacto</a>
              <Link to="/login" className="block text-[#133254] font-bold py-2">Iniciar Sesión</Link>
              <Link to="/register" className="block bg-[#26C6DA] text-white text-center px-6 py-3 rounded-full font-bold">Descargar App</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#133254] via-[#173d66] to-[#26C6DA]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                <img src="/icon.png" alt="BioDatax" className="h-16 w-16 animate-bounce" />
                <h1 className="text-5xl md:text-7xl font-bold text-white">BioDatax</h1>
              </div>
              <p className="text-xl md:text-2xl text-white/90 mb-4 font-bold tracking-wide">
                IMPACTO Y PROTECCIÓN DE DATOS ECOLÓGICOS
              </p>
              <p className="text-lg text-white/80 mb-10 max-w-2xl">
                Accede a la red global de reportes y análisis avanzados para la conservación. 
                Una plataforma innovadora que conecta ciencia, tecnología y ecología.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/register" className="bg-white text-[#133254] px-8 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-center">
                  COMENZAR AHORA
                </Link>
                <a href="#acerca" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#133254] transition-all transform hover:-translate-y-1 text-center">
                  Saber más
                </a>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#26C6DA] to-[#07cdd7] rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <img src="/icon.png" alt="BioDatax" className="relative h-64 w-64 md:h-80 md:w-80 animate-float" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Acerca de */}
      <section id="acerca" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#133254] mb-4">Acerca de BioDatax</h2>
            <div className="w-24 h-1 bg-[#26C6DA] mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4">¿Qué es BioDatax?</h3>
              <p className="text-[#718096] leading-relaxed">
                Es una plataforma integral de monitoreo ecológico que permite a investigadores, 
                científicos y ciudadanos reportar, analizar y proteger datos ambientales críticos 
                para la conservación de nuestro planeta.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4">Objetivo Principal</h3>
              <p className="text-[#718096] leading-relaxed">
                Crear la red más grande de datos ecológicos del mundo, facilitando el intercambio 
                de información científica y promoviendo acciones concretas para la protección 
                del medio ambiente.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4">Beneficios</h3>
              <ul className="text-[#718096] space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#26C6DA]">✓</span>
                  Acceso global a datos en tiempo real
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#26C6DA]">✓</span>
                  Herramientas de análisis avanzado
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#26C6DA]">✓</span>
                  Protección de datos garantizada
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#26C6DA]">✓</span>
                  Comunidad científica activa
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Características */}
      <section id="caracteristicas" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#133254] mb-4">Características</h2>
            <p className="text-lg text-[#718096] max-w-2xl mx-auto">
              Descubre todas las herramientas que BioDatax tiene para ti
            </p>
            <div className="w-24 h-1 bg-[#26C6DA] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-[#FAFCFD] p-8 rounded-2xl hover:bg-gradient-to-br hover:from-[#133254] hover:to-[#26C6DA] transition-all duration-300 hover:shadow-2xl hover:transform hover:-translate-y-2">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">📊</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4 group-hover:text-white transition-colors">Reportes Globales</h3>
              <p className="text-[#718096] group-hover:text-white/90 leading-relaxed">
                Accede a datos ecológicos de todo el mundo en tiempo real. Visualiza tendencias, 
                patrones y cambios ambientales con reportes detallados y actualizados.
              </p>
            </div>

            <div className="group bg-[#FAFCFD] p-8 rounded-2xl hover:bg-gradient-to-br hover:from-[#133254] hover:to-[#26C6DA] transition-all duration-300 hover:shadow-2xl hover:transform hover:-translate-y-2">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">🔬</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4 group-hover:text-white transition-colors">Análisis Avanzado</h3>
              <p className="text-[#718096] group-hover:text-white/90 leading-relaxed">
                Herramientas de análisis de datos para investigadores. Procesamiento inteligente, 
                gráficos interactivos y métricas de impacto ambiental.
              </p>
            </div>

            <div className="group bg-[#FAFCFD] p-8 rounded-2xl hover:bg-gradient-to-br hover:from-[#133254] hover:to-[#26C6DA] transition-all duration-300 hover:shadow-2xl hover:transform hover:-translate-y-2">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">🛡️</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4 group-hover:text-white transition-colors">Protección de Datos</h3>
              <p className="text-[#718096] group-hover:text-white/90 leading-relaxed">
                Cumplimiento con normativas de privacidad ecológica. Encriptación de nivel militar 
                y control total sobre tus datos científicos.
              </p>
            </div>

            <div className="group bg-[#FAFCFD] p-8 rounded-2xl hover:bg-gradient-to-br hover:from-[#133254] hover:to-[#26C6DA] transition-all duration-300 hover:shadow-2xl hover:transform hover:-translate-y-2">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">🌐</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4 group-hover:text-white transition-colors">Red Colaborativa</h3>
              <p className="text-[#718096] group-hover:text-white/90 leading-relaxed">
                Conecta con científicos y organizaciones de todo el mundo. Comparte 
                hallazgos, colabora en proyectos y amplía tu red profesional.
              </p>
            </div>

            <div className="group bg-[#FAFCFD] p-8 rounded-2xl hover:bg-gradient-to-br hover:from-[#133254] hover:to-[#26C6DA] transition-all duration-300 hover:shadow-2xl hover:transform hover:-translate-y-2">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">📱</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4 group-hover:text-white transition-colors">App Móvil</h3>
              <p className="text-[#718096] group-hover:text-white/90 leading-relaxed">
                Accede desde cualquier lugar con nuestra aplicación móvil. Reporta 
                incidencias, consulta datos y colabora desde tu dispositivo.
              </p>
            </div>

            <div className="group bg-[#FAFCFD] p-8 rounded-2xl hover:bg-gradient-to-br hover:from-[#133254] hover:to-[#26C6DA] transition-all duration-300 hover:shadow-2xl hover:transform hover:-translate-y-2">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">🤖</div>
              <h3 className="text-2xl font-bold text-[#133254] mb-4 group-hover:text-white transition-colors">IA Integrada</h3>
              <p className="text-[#718096] group-hover:text-white/90 leading-relaxed">
                Inteligencia artificial para predicción de patrones ecológicos. 
                Alertas tempranas y recomendaciones automatizadas de conservación.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAFCFD]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#133254] mb-4">Video Demostrativo</h2>
            <p className="text-lg text-[#718096] max-w-2xl mx-auto">
              Conoce cómo BioDatax está transformando la conservación ecológica
            </p>
            <div className="w-24 h-1 bg-[#26C6DA] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#133254] to-[#26C6DA] p-2">
              <div className="aspect-video bg-[#133254] rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🎬</div>
                  <p className="text-white text-xl font-bold mb-2">Video de Demostración</p>
                  <p className="text-white/70">Inserta aquí tu video de YouTube o Vimeo</p>
                  <div className="mt-6">
                    <button className="bg-white text-[#133254] px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all">
                      ▶ Ver Video
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-[#718096] mt-6">
              Aprende a usar BioDatax en menos de 3 minutos
            </p>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#133254] mb-4">Contacto</h2>
            <p className="text-lg text-[#718096] max-w-2xl mx-auto">
              ¿Tienes preguntas? Estamos aquí para ayudarte
            </p>
            <div className="w-24 h-1 bg-[#26C6DA] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[#133254] font-bold mb-2">Nombre Completo</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 rounded-xl border-2 border-[#E2E8F0] focus:border-[#26C6DA] focus:outline-none transition-colors text-[#133254]"
                  placeholder="Juan Pérez"
                />
              </div>

              <div>
                <label className="block text-[#133254] font-bold mb-2">Correo Electrónico</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-6 py-4 rounded-xl border-2 border-[#E2E8F0] focus:border-[#26C6DA] focus:outline-none transition-colors text-[#133254]"
                  placeholder="ejemplo@email.com"
                />
              </div>

              <div>
                <label className="block text-[#133254] font-bold mb-2">Mensaje</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-6 py-4 rounded-xl border-2 border-[#E2E8F0] focus:border-[#26C6DA] focus:outline-none transition-colors text-[#133254] resize-none"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#26C6DA] text-white font-bold py-4 rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-[#26C6DA]/30 hover:shadow-xl transform hover:-translate-y-1"
              >
                ENVIAR MENSAJE
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#133254] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/icon.png" alt="BioDatax" className="h-10 w-10" />
                <span className="font-bold text-xl">BioDatax</span>
              </div>
              <p className="text-white/70">
                Impacto y protección de datos ecológicos para un futuro sostenible.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Enlaces Legales</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://docs.google.com/document/d/1MeL1rSUJNhey910BQcYl0kOXgI9AYM8vOdYyriXEvD4/edit?usp=sharing" target="_blank" className="text-white/70 hover:text-[#26C6DA] transition-colors">
                    Aviso de Privacidad
                  </a>
                </li>
                <li>
                  <a href="https://docs.google.com/document/d/1MeL1rSUJNhey910BQcYl0kOXgI9AYM8vOdYyriXEvD4/edit?usp=sharing" target="_blank" className="text-white/70 hover:text-[#26C6DA] transition-colors">
                    Términos y Condiciones
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/70 hover:text-[#26C6DA] transition-colors">
                    Política de Cookies
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <ul className="space-y-2 text-white/70">
                <li>📧 contacto@biodatax.com</li>
                <li>📱 +52 123 456 7890</li>
                <li>📍 Ciudad de México, México</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-white/60">
            <p>Powered by BioDatax © 2026. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Animaciones CSS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

export default App
