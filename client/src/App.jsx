import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion.jsx'
import { Cpu, Zap, Settings, Shield, Star, Phone, Mail, MapPin, Monitor, Package, ExternalLink, Instagram, Copy, Check } from 'lucide-react'
import pc1 from './assets/IMG-20250630-WA0037.jpg'
import pc2 from './assets/IMG-20250630-WA0039.jpg'
import pc3 from './assets/IMG-20250630-WA0040.jpg'
import pc4 from './assets/IMG-20250630-WA0041.jpg'
import pc5 from './assets/IMG-20250630-WA0042.jpg'
import pc6 from './assets/IMG-20250630-WA0043.jpg'
import pc7 from './assets/IMG-20250630-WA0044.jpg'
import pc8 from './assets/IMG-20250630-WA0045.jpg'
import pc9 from './assets/IMG-20250630-WA0046.jpg'
import pc10 from './assets/IMG-20250630-WA0047.jpg'
import pc11 from './assets/IMG-20250630-WA0048.jpg'
import pc12 from './assets/IMG-20250630-WA0049.jpg'
import pc13 from './assets/IMG-20250630-WA0050.jpg'
import pc14 from './assets/IMG-20250630-WA0051.jpg'
import pc15 from './assets/pc-portfolio-15.jpg'
import './App.css'

const rfcompLogo = '/rfcomp-logo.png'

const customerReviews = [
  {
    initial: 'M',
    name: 'Marcelo',
    since: 'Na OLX desde agosto de 2023',
    product: 'Kit AMD Athlon 3000G + Placa-mãe ASUS A320M - Completo',
    quote: 'Ótimo vendedor, trouxe a mobo e o processador em perfeitas condições e respondeu todas as minhas dúvidas. Aprovo e recomendo!!!',
    date: '22/01/2026 - 19h48',
  },
  {
    initial: 'B',
    name: 'Bernadete',
    since: 'Na OLX desde fevereiro de 2018',
    product: 'Kit Gamer - Placa Mãe Machinist X99 B9 + Xeon E5 2667 V4',
    quote: 'Tudo certo e funcionando nota 10',
    date: '10/01/2026 - 19h30',
  },
  {
    initial: 'L',
    name: 'Leandro',
    since: 'Na OLX desde novembro de 2024',
    product: 'Placa de vídeo - AMD RX 470 4Gb - Desempenho Semelhante a RX 580',
    quote: 'Funcionou tudo bem, ótimo vendedor. Atencioso e comunicativo. Fez testes e tudo mais conforme eu pedia. Valeu muito a pena.',
    date: '21/11/2025 - 13h18',
  },
  {
    initial: 'A',
    name: 'Arthur',
    since: 'Na OLX desde novembro de 2018',
    product: 'Placa Mãe Intel H470 - Lga1200 - Revenger - 10ª e 11ª Geração Intel',
    quote: 'Enviou rápido, negociou bem, gente fina. E o produto tava em ótimo estado',
    date: '12/11/2025 - 19h24',
  },
]

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedImage, setSelectedImage] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible')

            entry.target.querySelectorAll('[data-counter-target]').forEach((counter) => {
              if (counter.dataset.counted === 'true') return

              counter.dataset.counted = 'true'
              const target = Number(counter.dataset.counterTarget)
              const prefix = counter.dataset.counterPrefix || ''
              const suffix = counter.dataset.counterSuffix || ''
              const duration = 1000
              const startedAt = performance.now()

              const updateCounter = (now) => {
                const progress = Math.min((now - startedAt) / duration, 1)
                const easedProgress = 1 - Math.pow(1 - progress, 3)
                const value = Math.floor(target * easedProgress)
                counter.textContent = `${prefix}${value}${suffix}`

                if (progress < 1) {
                  requestAnimationFrame(updateCounter)
                } else {
                  counter.textContent = `${prefix}${target}${suffix}`
                }
              }

              requestAnimationFrame(updateCounter)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.fade-in-section').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const copyToClipboard = () => {
    navigator.clipboard.writeText('renan.rfcomp@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setActiveSection(sectionId)
  }

  const pcPortfolio = [
    { id: 1, image: pc1, title: "Pc Gamer Full White" },
    { id: 2, image: pc2, title: "Pc Gamer Xeon" },
    { id: 3, image: pc3, title: "Pc Gamer Ryzen 5 Vega 11" },
    { id: 4, image: pc4, title: "Pc Gamer Ryzen 7 e Rtx 3080" },
    { id: 5, image: pc5, title: "Pc Gamer AMD" },
    { id: 6, image: pc6, title: "Pc Gamer Xeon Rtx 3060" },
    { id: 7, image: pc7, title: "Pc Gamer AM5" },
    { id: 8, image: pc8, title: "Pc Gamer Mini ITX" },
    { id: 9, image: pc9, title: "Pc Gamer Am4" },
    { id: 10, image: pc10, title: "Pc Gamer Lian Li" },
    { id: 11, image: pc11, title: "Pc Gamer Ryzen 5 + Rx 580" },
    { id: 12, image: pc12, title: "Pc Gamer The Tower 100" },
    { id: 13, image: pc13, title: "Pc Gamer Infinity" },
    { id: 14, image: pc14, title: "Pc Gamer Xeon Full White" },
    { id: 15, image: pc15, title: "Pc Gamer Intel I7 e RX 570" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Header */}
      <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-cyan-500/20 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src={rfcompLogo} alt="RFComp Logo" className="h-12 w-auto" />
          </div>
          <nav className="hidden md:flex space-x-6">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-cyan-300 hover:text-cyan-100 transition-colors"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-cyan-300 hover:text-cyan-100 transition-colors"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="text-cyan-300 hover:text-cyan-100 transition-colors"
            >
              Portfólio
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-cyan-300 hover:text-cyan-100 transition-colors"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-cyan-300 hover:text-cyan-100 transition-colors"
            >
              Contato
            </button>
            <button 
              onClick={() => scrollToSection('parts')}
              className="text-cyan-300 hover:text-cyan-100 transition-colors"
            >
              Peças
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <img src={rfcompLogo} alt="RFComp" className="h-32 w-auto mx-auto mb-6" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight">
            Tecnologia com Transparência e Preço Justo
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Qualidade, preço justo e atendimento de verdade
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('services')}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-3 text-lg"
            >
              Nossos Serviços
            </Button>
            <Button 
              onClick={() => scrollToSection('portfolio')}
              className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-3 text-lg"
            >
              Ver Portfólio
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline" 
              className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-3 text-lg"
            >
              Entre em Contato
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Nossos Serviços
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="bg-slate-800/50 border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <Monitor className="h-8 w-8 text-cyan-400" />
                  <CardTitle className="text-cyan-300">Montagem Personalizada</CardTitle>
                </div>
                <CardDescription className="text-slate-400">
                  PCs gamer sob encomenda
                </CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                <p>Construa o PC dos seus sonhos! Escolha processador, placa-mãe, memória, armazenamento e muito mais. Cada máquina é montada com precisão e testada para desempenho máximo.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <Package className="h-8 w-8 text-purple-400" />
                  <CardTitle className="text-purple-300">Venda de Componentes</CardTitle>
                </div>
                <CardDescription className="text-slate-400">
                  Peças de qualidade com preços competitivos
                </CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                <p>Processadores, placas-mãe, RAM, SSDs, fontes, coolers e muito mais. Todos os componentes são testados e vêm com garantia. Confira nosso catálogo na OLX.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <Shield className="h-8 w-8 text-blue-400" />
                  <CardTitle className="text-blue-300">Suporte Técnico</CardTitle>
                </div>
                <CardDescription className="text-slate-400">
                  Consultoria e suporte pós-venda
                </CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                <p>Tire suas dúvidas sobre especificações, compatibilidade de componentes e performance. Oferecemos consultoria técnica para ajudar na melhor escolha.</p>
              </CardContent>
            </Card>
          </div>

          {/* Mascote na seção de serviços */}
          <div className="flex justify-center mb-16">
            <img 
              src="/rfcomp-mascote.png" 
              alt="Mascote RFComp" 
              className="h-40 w-auto mascote-bounce cursor-pointer"
            />
          </div>

          {/* Quality Section */}
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-8 text-cyan-300">Qualidade e Confiabilidade</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Shield className="h-12 w-12 text-cyan-400 mb-4" />
                <h4 className="text-xl font-semibold text-cyan-300 mb-2">Peças de Qualidade</h4>
                <p className="text-slate-400">Utilizamos apenas componentes das marcas mais renomadas do mercado</p>
              </div>
              <div className="flex flex-col items-center">
                <Star className="h-12 w-12 text-purple-400 mb-4" />
                <h4 className="text-xl font-semibold text-purple-300 mb-2">Montagem Meticulosa</h4>
                <p className="text-slate-400">Atenção aos detalhes em cada aspecto da montagem</p>
              </div>
              <div className="flex flex-col items-center">
                <Zap className="h-12 w-12 text-blue-400 mb-4" />
                <h4 className="text-xl font-semibold text-blue-300 mb-2">Performance Máxima</h4>
                <p className="text-slate-400">Sistemas testados para operar em seu potencial máximo</p>
              </div>
            </div>
          </div>

          {/* Custom Build Section */}
          <Card className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 border-cyan-500/30">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Montagens Sob Encomenda
              </CardTitle>
              <CardDescription className="text-lg text-slate-300">
                Seu PC, do Seu Jeito
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                Oferecemos um serviço de montagem sob encomenda, onde você tem total liberdade para personalizar cada aspecto da sua máquina. 
                Compartilhe suas necessidades, orçamento e jogos favoritos, e nós construiremos um PC que atenda precisamente às suas especificações.
              </p>
              <Button 
                onClick={() => scrollToSection('budget')}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-3"
              >
                Solicite Seu Orçamento
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 px-4 bg-slate-900/30 fade-in-section">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Nossos PCs Montados
          </h2>
          <div className="flex items-center justify-center mb-12">
            <Monitor className="h-8 w-8 text-cyan-400 mr-3" />
            <p className="text-lg text-slate-300 text-center">
              Confira nossos PCs gamer disponíveis na OLX
            </p>
          </div>
          <div className="text-center mb-8">
            <a
              href="https://www.olx.com.br/perfil/renan-felix-6ab2f56f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              <Monitor className="h-5 w-5" />
              Ver Todos os PCs na OLX
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {pcPortfolio.map((pc) => (
              <a
                key={pc.id}
                href="https://www.olx.com.br/perfil/renan-felix-6ab2f56f"
                target="_blank"
                rel="noopener noreferrer"
                className="group cursor-pointer block"
              >
                <div className="relative overflow-hidden rounded-lg bg-slate-800/50 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
                  <img 
                    src={pc.image} 
                    alt={pc.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-cyan-300 font-semibold text-sm">{pc.title}</p>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <img 
              src={selectedImage.image} 
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-slate-900/50 hover:bg-slate-900/80 rounded-full p-2 transition-colors"
            >
              ✕
            </button>
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="text-cyan-300 font-semibold text-lg bg-slate-900/80 rounded-lg p-2">
                {selectedImage.title}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-900/50 fade-in-section">
        <div className="container mx-auto">
          {/* Quem Somos */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Quem Somos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-slate-300 mb-6">
                  A RFComp é uma empresa especializada na venda de computadores e peças, criada em 2019 com o objetivo de oferecer produtos de qualidade com preço acessível e um atendimento realmente diferenciado.
                </p>
                <p className="text-lg text-slate-300 mb-6">
                  A empresa nasceu da própria experiência de dificuldade ao montar um primeiro computador, onde faltavam explicações claras, transparência nas vendas e suporte verdadeiro ao cliente.
                </p>
                <p className="text-lg text-slate-300">
                  Por isso, desde o início, a RFComp foi construída com a ideia de fazer diferente: orientar, explicar, testar e garantir que cada cliente compre exatamente o que precisa.
                </p>
              </div>
              <div className="flex justify-center">
                <img 
                  src="/rfcomp-atendimento.png" 
                  alt="Atendimento RFComp" 
                  className="w-full max-w-md h-auto"
                />
              </div>
            </div>
          </div>

          {/* Nossa Historia */}
          <div className="mb-20 bg-slate-800/50 rounded-lg p-8 border border-cyan-500/20">
            <h3 className="text-3xl font-bold mb-6 text-cyan-400">Nossa História</h3>
            <p className="text-lg text-slate-300 mb-6">
              A RFComp surgiu da paixão por tecnologia e da vontade de ajudar outras pessoas a montarem seus computadores sem passar pelas mesmas dificuldades que muitos enfrentam no início.
            </p>
            <p className="text-lg text-slate-300 mb-6">
              Antes de entender sobre hardware, foi difícil escolher peças, confiar nas recomendações e ter certeza de que o computador realmente atenderia ao que era necessário.
            </p>
            <p className="text-lg text-slate-300 mb-6">
              Isso motivou a criação da RFComp, com a proposta de vender com transparência, explicar de forma simples quando necessário e aprofundar nos detalhes técnicos quando o cliente já possui conhecimento.
            </p>
            <p className="text-lg text-slate-300">
              Com o tempo, a empresa cresceu, passando a atender clientes em todo o Brasil, sempre mantendo o mesmo compromisso: preço justo, qualidade e respeito com cada cliente.
            </p>
          </div>

          {/* Missao, Visao e Valores */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold mb-12 text-center text-cyan-400">Missão, Visão e Valores</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Missao */}
              <Card className="bg-slate-800/50 border-cyan-500/30 hover:border-cyan-500/60 transition-colors">
                <CardHeader>
                  <CardTitle className="text-cyan-400 flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Missão
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">
                    Oferecer computadores e componentes de qualidade com preço justo, proporcionando um atendimento transparente, personalizado e responsável, garantindo que cada cliente adquira exatamente o que precisa, com suporte antes e depois da venda.
                  </p>
                </CardContent>
              </Card>

              {/* Visao */}
              <Card className="bg-slate-800/50 border-purple-500/30 hover:border-purple-500/60 transition-colors">
                <CardHeader>
                  <CardTitle className="text-purple-400 flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Visão
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">
                    Ser reconhecida em todo o Brasil como uma empresa confiável na venda de computadores e peças, referência em atendimento personalizado, transparência, custo-benefício e compromisso com a satisfação do cliente.
                  </p>
                </CardContent>
              </Card>

              {/* Valores */}
              <Card className="bg-slate-800/50 border-blue-500/30 hover:border-blue-500/60 transition-colors">
                <CardHeader>
                  <CardTitle className="text-blue-400 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Valores
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-slate-300 space-y-2">
                    <li>• Compromisso antes e depois da venda</li>
                    <li>• Respeito a todos os níveis de conhecimento</li>
                    <li>• Responsabilidade com o que vendemos</li>
                    <li>• Paixão por tecnologia</li>
                    <li>• Compromisso com a satisfação do cliente</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Por que escolher a RFComp */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg p-12 border border-cyan-500/30">
            <h3 className="text-3xl font-bold mb-8 text-center text-cyan-400">Por que escolher a RFComp</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold text-cyan-300 mb-4 flex items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  Análise Responsável
                </h4>
                <p className="text-slate-300">
                  Na RFComp, cada venda é feita com responsabilidade. Antes de indicar qualquer peça ou computador, analisamos a necessidade do cliente, explicamos de forma clara e, sempre que possível, mostramos testes reais para garantir que o produto realmente atenda ao que será utilizado.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-purple-300 mb-4 flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Atendimento Adaptado
                </h4>
                <p className="text-slate-300">
                  Atendemos desde iniciantes até usuários avançados, adaptando o atendimento conforme o nível de conhecimento, sempre com respeito, paciência e transparência.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-blue-300 mb-4 flex items-center gap-2">
                  <Cpu className="w-5 h-5" />
                  Suporte Contínuo
                </h4>
                <p className="text-slate-300">
                  Nosso compromisso não termina na venda. Continuamos dando suporte, tirando dúvidas e ajudando no que for necessário, porque acreditamos que confiança se constrói com responsabilidade.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-green-300 mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Qualidade Garantida
                </h4>
                <p className="text-slate-300">
                  Utilizamos apenas peças de qualidade comprovada e das marcas mais renomadas do mercado, garantindo durabilidade, desempenho e estabilidade para suas necessidades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-16 px-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 fade-in-section">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8">
              <div className="text-5xl md:text-6xl font-bold text-cyan-400 mb-2" data-counter-target="200" data-counter-prefix="+">+0</div>
              <div className="text-lg text-slate-300">PCs Montados</div>
              <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
            </div>
            <div className="p-8">
              <div className="text-5xl md:text-6xl font-bold text-purple-400 mb-2" data-counter-target="500" data-counter-prefix="+">+0</div>
              <div className="text-lg text-slate-300">Clientes Atendidos</div>
              <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mt-4 rounded-full" />
            </div>
            <div className="p-8">
              <div className="text-5xl md:text-6xl font-bold text-green-400 mb-2" data-counter-target="6" data-counter-suffix="+">0+</div>
              <div className="text-lg text-slate-300">Anos de Experiência</div>
              <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-cyan-500 mx-auto mt-4 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos de Clientes */}
      <section className="py-16 px-4 fade-in-section">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            O que Nossos Clientes Dizem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {customerReviews.map((review) => (
              <Card key={review.name} className="bg-slate-800/60 border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                      {review.initial}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{review.name}</p>
                      <p className="text-slate-400 text-xs">{review.since}</p>
                    </div>
                  </div>
                  <p className="text-cyan-300 text-sm mb-2"><span className="font-semibold">Produto avaliado:</span> {review.product}</p>
                  <div className="flex gap-0.5 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed flex-1">“{review.quote}”</p>
                  <p className="text-slate-500 text-xs mt-4">Avaliado em {review.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-slate-400 mb-4">Veja mais avaliações no nosso perfil da OLX</p>
            <a href="https://www.olx.com.br/perfil/renan-felix-6ab2f56f" target="_blank" rel="noopener noreferrer">
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white">
                Ver Perfil na OLX
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 fade-in-section">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Perguntas Frequentes
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-cyan-500/20">
              <AccordionTrigger className="text-cyan-300 hover:text-cyan-200">Qual é o prazo de entrega?</AccordionTrigger>
              <AccordionContent className="text-slate-300">
                O prazo varia conforme a localização. Para a região de Osasco e Grande São Paulo, geralmente entregamos em 3-5 dias úteis. Para outras regiões do Brasil, o prazo pode variar de 7-15 dias dependendo da transportadora.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-cyan-500/20">
              <AccordionTrigger className="text-cyan-300 hover:text-cyan-200">Como funciona a montagem personalizada?</AccordionTrigger>
              <AccordionContent className="text-slate-300">
                Você nos informa suas necessidades (uso gamer, trabalho, streaming, etc.), seu orçamento e preferências de marca. Nossos especialistas analisam a compatibilidade de todos os componentes, fazem recomendações e montam seu PC com precisão. Testamos tudo antes da entrega!
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-cyan-500/20">
              <AccordionTrigger className="text-cyan-300 hover:text-cyan-200">Posso solicitar um orçamento customizado?</AccordionTrigger>
              <AccordionContent className="text-slate-300">
                Claro! Entre em contato conosco via WhatsApp, email ou pelo formulário de contato. Descreva suas necessidades e receba um orçamento personalizado com as melhores opções de custo-benefício.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-cyan-500/20">
              <AccordionTrigger className="text-cyan-300 hover:text-cyan-200">Vocês fazem manutenção e suporte pós-venda?</AccordionTrigger>
              <AccordionContent className="text-slate-300">
                Sim! Oferecemos suporte completo após a venda. Pode ser limpeza, atualização de componentes, resolução de problemas ou qualquer dúvida técnica. Estamos sempre disponíveis para ajudar nossos clientes.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6" className="border-cyan-500/20">
              <AccordionTrigger className="text-cyan-300 hover:text-cyan-200">Qual é a forma de pagamento?</AccordionTrigger>
              <AccordionContent className="text-slate-300">
                Aceitamos transferência bancária, PIX, cartão de crédito e dinheiro (para retirada local em Osasco). Entre em contato para discutir as melhores opções de pagamento para seu caso.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Venda de Peças */}
      <section id="parts" className="py-16 px-4 bg-slate-900/50 fade-in-section">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Venda de Peças
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <Card className="bg-slate-800/50 border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <Package className="h-8 w-8 text-cyan-400" />
                  <CardTitle className="text-cyan-300">Componentes de Qualidade</CardTitle>
                </div>
                <CardDescription className="text-slate-400">
                  Peças novas e seminovas para seu PC
                </CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                <p>Processadores, placas-mãe, memória RAM, SSDs, fontes, coolers e muito mais. Todos os componentes são testados e vêm com garantia.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <Star className="h-8 w-8 text-purple-400" />
                  <CardTitle className="text-purple-300">Preços Competitivos</CardTitle>
                </div>
                <CardDescription className="text-slate-400">
                  Melhor custo-benefício do mercado
                </CardDescription>
              </CardHeader>
              <CardContent className="text-slate-300">
                <p>Oferecemos peças com os melhores preços da região, sem comprometer a qualidade. Consulte nosso catálogo na OLX.</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-lg text-slate-300 mb-6 max-w-2xl mx-auto">
              Confira nosso catálogo completo de peças na OLX. Temos uma grande variedade de componentes para montar ou atualizar seu PC gamer.
            </p>
            <a
              href="https://www.olx.com.br/perfil/renan-felix-6ab2f56f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              <Package className="h-5 w-5" />
              Ver Peças na OLX
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Formulário de Orçamento */}
      <section id="budget" className="py-16 px-4 bg-gradient-to-b from-slate-800/50 to-slate-900/50 fade-in-section">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Solicite um Orçamento
          </h2>
          <Card className="bg-slate-800/80 border-cyan-500/30">
            <CardContent className="pt-6">
                            <form action="https://formspree.io/f/xojpqooz" onSubmit={(event) => { event.preventDefault(); const form = event.currentTarget; const showStatus = (message, className) => { let status = form.querySelector('[data-form-status]'); if (!status) { status = document.createElement('p'); status.dataset.formStatus = ''; form.appendChild(status); } status.className = `text-sm text-center ${className}`; status.textContent = message; }; fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } }).then(() => { form.reset(); showStatus('Orçamento enviado com sucesso!', 'text-green-400'); }).catch(() => { showStatus('Não foi possível enviar agora. Tente novamente.', 'text-red-400'); }); }} className="space-y-6">
                <div>
                  <label className="block text-cyan-300 font-semibold mb-2">Nome Completo</label>
                  <input type="text" name="name" placeholder="Seu nome" required className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500" />
                </div>
                <div>
                  <label className="block text-cyan-300 font-semibold mb-2">Email</label>
                  <input type="email" name="email" placeholder="seu@email.com" required className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500" />
                </div>
                <div>
                  <label className="block text-cyan-300 font-semibold mb-2">Telefone/WhatsApp</label>
                  <input type="tel" name="phone" placeholder="(11) 9xxxx-xxxx" required className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500" />
                </div>
                <div>
                  <label className="block text-cyan-300 font-semibold mb-2">Tipo de Serviço</label>
                  <select name="serviceType" required className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/20 rounded-lg text-white focus:outline-none focus:border-cyan-500">
                    <option>Selecione um serviço</option>
                    <option>Montagem de PC Gamer</option>
                    <option>Compra de Componentes</option>
                    <option>Consultoria Técnica</option>
                    <option>Manutenção e Suporte</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-cyan-300 font-semibold mb-2">Descreva sua Necessidade</label>
                  <textarea name="description" placeholder="Conte-nos mais sobre o que você precisa..." rows="4" required className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500"></textarea>
                </div>
                <div>
                  <label className="block text-cyan-300 font-semibold mb-2">Orçamento Aproximado</label>
                  <input type="text" name="budget" placeholder="Ex: R$ 2.000 - R$ 3.000" className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500" />
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold py-3">
                  Enviar Orçamento
                </Button>
                <p className="text-slate-400 text-sm text-center">Você também pode entrar em contato diretamente via WhatsApp para uma resposta mais rápida!</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 fade-in-section">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Entre em Contato
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-slate-800/50 border-cyan-500/20 text-center hover:border-cyan-500/60 transition-colors">
              <CardHeader>
                <Phone className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
                <CardTitle className="text-cyan-300">Telefone</CardTitle>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://wa.me/5511992304857?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20seus%20servi%C3%A7os%20e%20pre%C3%A7os."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:text-cyan-200 font-semibold transition-colors"
                >
                  <p className="text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer">(11) 99230-4857</p>
                </a>
                <p className="text-slate-300 text-sm mt-2">Clique para conversar via WhatsApp</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20 text-center">
              <CardHeader>
                <Mail className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <CardTitle className="text-purple-300">Email</CardTitle>
              </CardHeader>
              <CardContent>                
                <div className="flex items-center justify-center gap-2 mb-3">
                  <p className="text-slate-300">renan.rfcomp@gmail.com</p>
                  <button
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-purple-500/20 rounded-lg transition-colors"
                    title="Copiar email"
                  >
                    {copied ? (
                      <Check className="h-5 w-5 text-green-400" />
                    ) : (
                      <Copy className="h-5 w-5 text-purple-400 hover:text-purple-300" />
                    )}
                  </button>
                </div>
                <p className="text-slate-300 text-sm">Envie suas especificações e receba um orçamento</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-500/20 text-center">
              <CardHeader>
                <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <CardTitle className="text-blue-300">Localização</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">Osasco, SP</p>
                <p className="text-slate-300">Atendemos em toda a região</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-pink-500/20 text-center hover:border-pink-500/60 transition-colors">
              <CardHeader>
                <Instagram className="h-12 w-12 text-pink-400 mx-auto mb-4" />
                <CardTitle className="text-pink-300">Instagram</CardTitle>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://www.instagram.com/rfcomp.oficial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-300 hover:text-pink-200 font-semibold transition-colors"
                >
                  <p className="text-slate-300 hover:text-pink-300 transition-colors cursor-pointer">@rfcomp.oficial</p>
                </a>
                <p className="text-slate-300 text-sm mt-2">Siga nosso perfil</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-cyan-500/20 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Logo e Descrição */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
                <img src={rfcompLogo} alt="RFComp" className="h-12 w-auto" />
              </div>
              <p className="text-slate-400 text-sm">Tecnologia com Transparência e Preço Justo</p>
            </div>

            {/* Informações Legais */}
            <div className="text-center">
              <h3 className="text-cyan-400 font-semibold mb-3">Empresa</h3>
              <p className="text-slate-400 text-sm mb-2">RFCOMP TECNOLOGIA LTDA</p>
              <p className="text-slate-500 text-xs">CNPJ: 35.092.607/0001-23</p>
            </div>

            {/* Contato */}
            <div className="text-center md:text-right">
              <h3 className="text-cyan-400 font-semibold mb-3">Contato</h3>
              <p className="text-slate-400 text-sm mb-1">(11) 99230-4857</p>
              <p className="text-slate-400 text-sm mb-3">renan.rfcomp@gmail.com</p>
              <a 
                href="https://www.instagram.com/rfcomp.oficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-pink-400 hover:text-pink-300 transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="text-sm">@rfcomp.oficial</span>
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-slate-700 pt-6 text-center">
            <p className="text-slate-400 mb-1">© 2026 RFCOMP TECNOLOGIA LTDA. Todos os direitos reservados.</p>
            <p className="text-slate-500 text-xs">Osasco, SP</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/5511992304857?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20seus%20servi%C3%A7os%20e%20pre%C3%A7os."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-bounce-slow"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}

export default App
