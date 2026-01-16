import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  MessageSquareX,
  Clock,
  Zap,
  ArrowRight,
  AlertCircle,
  FileText,
  Calculator,
  Receipt,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Layout,
  Settings,
  Globe,
  Database,
  MessageCircle,
  Menu,
  X,
  Calendar,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { LOGO_URL, CUSTOMER_EXP_ICON, FOUNDER_IMAGE, SIGNATURE_IMAGE, WA_BASE, MSGS } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const benefits = [
    {
      icon: <MessageSquareX size={48} className="text-brand-green" />,
      borderColor: "hover:border-brand-green/50",
      title: "Menos WhatsApp",
      desc: "O sistema faz o primeiro atendimento, filtrando apenas solicitações qualificadas."
    },
    {
      icon: <ShieldCheck size={48} className="text-brand-blue" />,
      borderColor: "hover:border-brand-blue/50",
      title: "Credibilidade",
      desc: "Sua marca ganha autoridade com uma apresentação moderna e profissional."
    },
    {
      icon: <Clock size={48} className="text-orange-500" />,
      borderColor: "hover:border-orange-500/50",
      title: "Zero Erros",
      desc: "Informações centralizadas eliminam falhas na coleta de dados dos clientes."
    },
    {
      icon: <Layout size={48} className="text-brand-green" />,
      borderColor: "hover:border-brand-green/50",
      title: "Padronização",
      desc: "Todos os pedidos seguem o mesmo formato, evitando ruídos e informações incompletas."
    },
    {
      icon: <CheckCircle2 size={48} className="text-brand-blue" />,
      borderColor: "hover:border-brand-blue/50",
      title: "Autoridade",
      desc: "Experiência mais profissional desde o primeiro contato. O cliente percebe organização, clareza e credibilidade desde o início."
    },
    {
      icon: <TrendingUp size={48} className="text-orange-500" />,
      borderColor: "hover:border-orange-500/50",
      title: "Escalabilidade",
      desc: "Atendimento que acompanha o crescimento do negócio. Organização que funciona mesmo com aumento de demandas."
    }
  ];

  const faqs = [
    {
      q: "Quanto tempo demora para ficar pronto?",
      a: "Nosso prazo em contrato é de até 30 dias úteis, mas prezamos pela agilidade e geralmente entregamos antes disso, dependendo do envio do seu material."
    },
    {
      q: "Eu mesmo consigo alterar fotos e preços depois?",
      a: "Sim! O sistema é totalmente editável. Você terá liberdade para atualizar informações, trocar fotos e gerenciar seu conteúdo sempre que precisar."
    },
    {
      q: "Como funciona o pagamento?",
      a: "O início do desenvolvimento acontece após o pagamento do Setup + Mensalidade (ou valor integral à vista) e o envio dos materiais (fotos e textos)."
    },
    {
      q: "Qual a duração do plano e como funciona a renovação?",
      a: "Nossos planos têm duração de 12 meses com renovação automática. Isso garante que sua plataforma de agendamentos e gestão nunca fique fora do ar, mantendo sua empresa sempre disponível para novos clientes e seus processos organizados 24h por dia."
    },
    {
      q: "Posso ver como funciona antes de contratar?",
      a: "Com certeza! Você pode agendar uma breve demonstração de 15 min comigo para ver um sistema em modo teste e tirar todas as suas dúvidas."
    },
    {
      q: "O que eu preciso enviar para vocês?",
      a: "Após nossa reunião de alinhamento, você nos envia as fotos dos seus produtos/serviços, as descrições e os dados que deseja coletar dos seus clientes. Nós cuidamos de toda a montagem estratégica."
    }
  ];

  return (
    <div className="min-h-screen selection:bg-[#00E6A8] selection:text-[#0A1E29] bg-brand-dark text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A1E29]/90 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#hero" className="hover:opacity-80 transition-opacity flex items-center group">
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-white">EASY</span>
              <span className="gradient-text ml-2 group-hover:brightness-125 transition-all">FLOW</span>
            </span>
          </a>

          <div className="flex items-center gap-4 sm:gap-10">
            <div className="hidden md:flex items-center gap-10">
              <a href="#solucao" className="text-white/80 hover:text-brand-green transition-colors font-medium text-sm uppercase tracking-wider">Soluções</a>
              <a href="#sobre" className="text-white/80 hover:text-brand-green transition-colors font-medium text-sm uppercase tracking-wider">Sobre Nós</a>
              <a href="#cta" className="text-white/80 hover:text-brand-green transition-colors font-medium text-sm uppercase tracking-wider">Investimento</a>
            </div>

            <a
              href={`${WA_BASE}${MSGS.especialista}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block px-6 py-2.5 bg-brand-gradient text-[#0A1E29] font-bold rounded-full cta-button text-xs uppercase tracking-widest transition-all"
            >
              Falar com Especialista
            </a>

            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-white hover:text-brand-green transition-colors"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <div className={`md:hidden absolute top-full left-0 w-full bg-[#0A1E29] border-b border-white/10 transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 py-6 flex flex-col gap-4">
            <a href="#solucao" onClick={() => setIsMenuOpen(false)} className="text-white text-lg font-medium py-3 border-b border-white/5">Soluções</a>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-white text-lg font-medium py-3 border-b border-white/5">Sobre Nós</a>
            <a href="#cta" onClick={() => setIsMenuOpen(false)} className="text-white text-lg font-medium py-3 border-b border-white/5">Investimento</a>
            <a
              href={`${WA_BASE}${MSGS.especialista}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 bg-brand-gradient text-[#0A1E29] font-bold rounded-xl mt-2"
            >
              Falar com Especialista
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-52 md:pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-green/10 rounded-full blur-[120px] -z-10 opacity-30 animate-pulse"></div>
        <div className="absolute top-40 -right-20 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px] -z-10 opacity-20"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
          <div className="lg:w-3/5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
              <span className="text-xs font-bold tracking-[0.2em] text-brand-green uppercase">Novidade: Lançamento Easy Flow</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-8 leading-[1.3] tracking-tight">
              Todas as informações dos seus serviços, valores e <span className="gradient-text py-1">pré-agendamentos</span> em um único lugar.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Chega de enviar PDFs, planilhas e mensagens soltas no WhatsApp.
              Com o <span className="text-brand-green font-semibold">Easy Flow</span>, seu cliente acessa um único link, visualiza todos os serviços e/ou roteiros disponíveis, confere valores, solicita o pré-agendamento e preenche os dados necessários em poucos cliques.
              <br className="hidden md:block mt-4" />
              <span className="mt-4 block text-gray-400">
                Assim, você recebe as informações organizadas, ganha agilidade na comunicação por WhatsApp ou e-mail e conduz o atendimento com muito mais clareza e profissionalismo.
              </span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <a
                href={`${WA_BASE}${MSGS.hero}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-12 py-5 bg-brand-green text-[#0A1E29] font-black text-xl rounded-2xl cta-button flex items-center justify-center gap-3 group"
              >
                Quero meu Easy Flow <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="lg:w-2/5 flex justify-center lg:justify-end relative">
             <div className="relative group">
                <div className="absolute -inset-4 bg-brand-gradient opacity-20 blur-2xl rounded-full animate-pulse group-hover:opacity-40 transition-opacity"></div>
                <img 
                  src={LOGO_URL} 
                  alt="Easy Flow Brand Asset" 
                  className="relative z-10 w-full max-w-[450px] h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,230,168,0.3)] hover:scale-105 transition-transform duration-500"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Bloco Editado: Personalização Total */}
      <section className="py-24 bg-white text-[#0A1E29] relative z-10">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-10 leading-[1.3]">
            Personalização total para uma <span className="gradient-text py-2">gestão sem esforço.</span>
          </h2>
          <div className="space-y-8 mb-12">
            <p className="text-xl md:text-2xl leading-relaxed font-medium text-[#0A1E29]/90">
              Chega de enviar PDFs estáticos e planilhas confusas. O Easy Flow não é apenas um app, é uma solução de gestão sob medida. Através de uma consultoria estratégica online, nós alinhamos cada detalhe do seu negócio e entregamos o sistema 100% pronto para usar, com sua identidade visual, fotos e textos organizados profissionalmente.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed font-medium text-[#0A1E29]/90">
              O resultado? Seu cliente desfruta de uma experiência imersiva e moderna, enquanto você mantém o controle total em um único lugar, sem precisar dominar ferramentas complexas.
            </p>
          </div>
          <div className="flex justify-center">
            <a
              href={`${WA_BASE}${MSGS.demonstracao}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#0A1E29] text-white font-bold text-xl rounded-2xl hover:scale-105 transition-transform shadow-xl group"
            >
              <Calendar size={24} className="group-hover:text-brand-green transition-colors" />
              Agendar demonstração ao vivo
            </a>
          </div>
        </div>
      </section>

      {/* Novo Bloco: Do Caos à Organização (Case Study) */}
      <section className="py-24 bg-brand-dark relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-[1.3]">
              Do Caos à Organização: <br className="hidden md:block" />
              <span className="gradient-text py-2">Como o Easy Flow transformou minha própria Agência</span>
            </h2>
            <p className="text-xl text-gray-400 font-medium max-w-3xl mx-auto">
              Antes de oferecer para você, eu validei o sistema em + de 10 operações diferentes do setor de turismo.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* O Problema */}
            <div className="glass-card p-10 rounded-[2.5rem] border-red-500/20 bg-red-500/5 group hover:bg-red-500/10 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-red-500/20 rounded-xl text-red-400">
                  <AlertCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold">O Problema</h3>
              </div>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Eu perdia horas enviando PDFs, explicando preços pelo WhatsApp e conferindo planilhas de reservas que nunca batiam.
              </p>
            </div>

            {/* A Solução */}
            <div className="glass-card p-10 rounded-[2.5rem] border-brand-green/20 bg-brand-green/5 group hover:bg-brand-green/10 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-brand-green/20 rounded-xl text-brand-green">
                  <Zap size={32} />
                </div>
                <h3 className="text-2xl font-bold">A Solução</h3>
              </div>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Centralizei tudo no Easy Flow. O cliente passou a ter autonomia para ver fotos, ler descrições e preencher o cadastro sozinho.
              </p>
            </div>
          </div>

          {/* Resultados */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center mb-12">O Resultado</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="glass-card p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform">
                <div className="mb-6 inline-flex p-5 bg-white/5 rounded-3xl text-brand-blue group-hover:scale-110 transition-transform">
                  <Clock size={40} />
                </div>
                <h4 className="text-4xl font-black text-white mb-2">Tempo</h4>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Redução de <span className="text-brand-blue font-bold">40%</span> no tempo gasto com atendimento repetitivo.
                </p>
              </div>
              <div className="glass-card p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform">
                <div className="mb-6 inline-flex p-5 bg-white/5 rounded-3xl text-brand-green group-hover:scale-110 transition-transform">
                  <TrendingUp size={40} />
                </div>
                <h4 className="text-4xl font-black text-white mb-2">Conversão</h4>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Aumento nas vendas, pois o cliente fecha o serviço no momento em que está navegando.
                </p>
              </div>
              <div className="glass-card p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform">
                <div className="mb-6 inline-flex p-5 bg-white/5 rounded-3xl text-orange-500 group-hover:scale-110 transition-transform">
                  <Database size={40} />
                </div>
                <h4 className="text-4xl font-black text-white mb-2">Gestão</h4>
                <p className="text-lg text-gray-400 leading-relaxed">
                  <span className="text-orange-500 font-bold">100%</span> dos dados dos clientes organizados em um só banco de dados.
                </p>
              </div>
            </div>
          </div>

          {/* Destaque Visual */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute -inset-4 bg-brand-gradient blur-3xl opacity-10 rounded-full"></div>
            <div className="relative glass-card p-10 md:p-14 rounded-[3.5rem] border-brand-green/30 text-center shadow-2xl">
              <p className="text-2xl md:text-3xl lg:text-4xl font-black italic leading-tight">
                "Hoje, o sistema que eu te ofereço é o mesmo <span className="text-brand-green">motor que roda a minha operação</span> todos os dias."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="solucoes" className="py-24 relative overflow-hidden bg-brand-dark/50 border-y border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
              Organização, agilidade e <br/>
              <span className="text-brand-green"> profissionalismo no seu atendimento.</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Tudo o que seu cliente precisa ver, preencher e solicitar, em um só lugar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Layout className="text-brand-green" size={32} />,
                title: "1. Tudo centralizado",
                desc: "Serviços, roteiros, valores e informações organizados em un único link."
              },
              {
                icon: <Settings className="text-brand-blue" size={32} />,
                title: "2. Pré-agendamento inteligente",
                desc: "O cliente solicita o serviço e você recebe as informações completas, sem troca excessiva de mensagens."
              },
              {
                icon: <Database className="text-brand-green" size={32} />,
                title: "3. Cadastro automático",
                desc: "Dados organizados desde o primeiro contato, prontos para dar sequência ao atendimento."
              },
              {
                icon: <MessageCircle className="text-brand-blue" size={32} />,
                title: "4. Comunicação mais rápida",
                desc: "Com as informações em mãos, o atendimento por WhatsApp ou e-mail se torna direto e eficiente."
              },
              {
                icon: <Globe className="text-brand-green" size={32} />,
                title: "5. Apresentação profissional",
                desc: "Transmita mais credibilidade para escolas, agências e parceiros desde o primeiro contato."
              },
              {
                icon: <Zap className="text-brand-blue" size={32} />,
                title: "6. Mais tempo para o que importa",
                desc: "Menos retrabalho operacional e mais foco na execução e no relacionamento com o cliente."
              }
            ].map((feature, i) => (
              <div key={i} className="glass-card p-10 rounded-[2.5rem] border-white/5 hover:border-brand-green/30 transition-all group">
                <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:bg-brand-green/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-2xl md:text-3xl font-bold italic opacity-80">
              <span className="gradient-text">O controle é seu. O sucesso é do seu negócio.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problema" className="py-20 bg-black/20 relative overflow-hidden scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">O Caos do Processo Atual</h2>
            <p className="text-gray-400 text-lg">Se você atende por agendamento ou serviços, já passou por isso:</p>
          </div>

          <div className="relative space-y-6 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-red-500/50 before:via-orange-500/50 before:to-red-500/50">
            {[
              { icon: <MessageSquareX className="text-red-400" />, text: "Cliente pede informações no seu WhatsApp" },
              { icon: <FileText className="text-orange-400" />, text: "Você envia um PDF ou várias mensagens soltas" },
              { icon: <AlertCircle className="text-yellow-400" />, text: "Ele pergunta preço, disponibilidade e detalhes" },
              { icon: <AlertCircle className="text-yellow-400" />, text: "Ele pergunta preço, disponibilidade e detalhes" },
              { icon: <Calculator className="text-blue-400" />, text: "Você precisa explicar tudo repetidamente" },
              { icon: <Receipt className="text-brand-green" />, text: "Confere os dados e tenta organizar o agendamento" },
              { icon: <RefreshCw className="text-red-500 animate-spin-slow" />, text: "E você repete esse processo exaustivo todos os dias..." },
            ].map((step, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 bg-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-20 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-6 rounded-3xl group-hover:bg-white/5 transition-colors">
                  <p className="text-gray-200 text-xl font-medium">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center glass-card p-10 rounded-[3rem] border-red-500/20">
            <p className="text-2xl md:text-3xl text-red-400 font-bold leading-relaxed">
              Isso consome seu tempo, gera erros e faz seu negócio parecer menos profissional do que ele realmente é.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Mockup - Bloco da Imagem 2 */}
      <section id="solucao" className="py-24 relative overflow-hidden scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              A Solução: <br/>
              <span className="gradient-text">Easy Flow</span>
            </h2>
            <div className="space-y-8 text-xl text-gray-300 leading-relaxed">
              <p>
                O Easy Flow centraliza todos os seus serviços em um <span className="text-white font-bold border-b-2 border-brand-green">fluxo digital inteligente</span>.
              </p>
              <p>
                Seu cliente acessa um link, vê os roteiros e/ou serviços, escolhe o que deseja e solicita o pré-agendamento com todos os dados — tudo em um só lugar.
              </p>
              <div className="flex items-center gap-4 text-brand-blue font-bold text-2xl py-6 border-y border-white/10">
                <Zap size={32} className="shrink-0 animate-pulse" />
                <span>Você apenas recebe a solicitação organizada e conduz o fechamento.</span>
              </div>
              <p className="text-white font-bold text-3xl">Simples. Profissional. Eficiente.</p>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-gradient opacity-20 blur-2xl rounded-3xl"></div>
              <div className="relative glass-card p-10 rounded-[3rem] border-brand-green/30 overflow-hidden group">
                {/* Logo Ajustado: Relative no mobile para não sobrepor o texto */}
                <div className="relative md:absolute md:top-6 md:right-6 w-20 h-20 md:w-24 md:h-24 mb-6 md:mb-0 opacity-40 md:opacity-20 group-hover:opacity-100 transition-opacity">
                  <img src={CUSTOMER_EXP_ICON} alt="Easy Flow Icon" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-8 text-brand-green">Experiência do Cliente:</h3>
                <ul className="space-y-6">
                  {[
                    "Visualização clara de todos os serviços",
                    "Roteiros e fotos que inspiram confiança",
                    "Solicitação de pré-agendamento intuitiva",
                    "Valores transparentes em tempo real",
                    "Preenchimento de dados em poucos cliques",
                    "Todas as informações reunidas para um atendimento mais rápido e preciso"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-gray-200 text-lg">
                      <CheckCircle2 size={24} className="text-brand-green shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 bg-brand-green/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-20 leading-tight">Benefícios para o seu negócio</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className={`glass-card p-10 rounded-[2.5rem] ${benefit.borderColor} transition-all hover:-translate-y-2 group flex flex-col items-center`}>
                <div className="mb-8 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-gray-400 text-lg">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre Nós Section - Bloco da Imagem 3 */}
      <section id="sobre" className="py-32 bg-white text-[#0A1E29] overflow-hidden scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
                <img src={FOUNDER_IMAGE} alt="Pati Tour" className="w-full h-auto object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-4 md:right-10 z-20 bg-[#0A1E29] text-white p-8 rounded-[2rem] shadow-2xl max-w-[340px]">
                <TrendingUp className="text-brand-green mb-4" size={32} />
                <p className="text-lg font-medium leading-relaxed italic">
                  "Organização não é luxo. É estratégia para quem quer faturar mais."
                </p>
              </div>
            </div>

            <div className="lg:w-1/2">
              <span className="text-[#00CFFF] font-bold uppercase tracking-[0.3em] text-sm mb-6 block">SOBRE NÓS</span>
              <h2 className="text-4xl md:text-6xl font-black mb-10 leading-[1.1]">
                A solução que nasceu da <span className="text-brand-green">experiência real</span> de quem empreende
              </h2>
              
              <div className="space-y-8 text-gray-600 leading-relaxed text-xl">
                <p>
                  A <strong>EASY BYZ CREATOR</strong> surgiu porque eu vivi exatamente a dor que você enfrenta hoje...
                </p>
                <p>
                  Ao organizar minha rotina com aplicativos, consegui economizar tempo, reduzir custos e abrir espaço para captar mais clientes.
                </p>
                <p>
                  Criamos aplicativos e sistemas simples, acessíveis e em português, pensados para negócios que precisam organizar processos, centralizar informações e profissionalizar sua operation.
                </p>
              </div>
              
              <div className="mt-16 flex flex-col items-end gap-2">
                <img src={SIGNATURE_IMAGE} alt="Assinatura" className="h-16 w-auto opacity-90" />
                <p className="hidden">Pati Tour • CEO & Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section (Investimento) - Bloco da Imagem 4 */}
      <section id="cta" className="py-32 relative overflow-hidden bg-brand-dark scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green/5 to-brand-blue/5 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-10 leading-tight">
            Invista em organização, profissionalismo e ganho de tempo
          </h2>
          <p className="text-xl text-gray-400 mb-20 max-w-4xl mx-auto leading-relaxed">
            Planos pensados para negócios que precisam centralizar informações, estruturar processos e otimizar o atendimento desde o primeiro contato.
          </p>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-[90rem] mx-auto mb-24 text-left">
            {/* PLANO BASIC RECORRENTE */}
            <div className="bg-white rounded-[3rem] p-8 text-brand-dark shadow-2xl flex flex-col items-center text-center group transition-all duration-500 hover:scale-[1.02] border-t-8 border-brand-blue">
              <span className="text-gray-400 font-bold tracking-widest text-xs mb-6 uppercase">PLANO BASIC</span>
              <div className="flex flex-col items-center mb-8">
                <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-1">ASSINATURA RECORRENTE</span>
                <span className="text-2xl md:text-3xl lg:text-3xl font-black mb-1 tracking-tighter whitespace-nowrap">
                   <span className="text-xs align-top mr-1">12x</span>R$ 379,00
                </span>
                <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">por mês via Pix ou boleto</span>
              </div>

              <ul className="mb-10 space-y-4 w-full text-left max-w-[260px]">
                {[
                  "Acesso completo ao Easy Flow",
                  "Sistema personalizado",
                  "Pré-agendamentos organizados"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-sm">
                    <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto w-full">
                <p className="text-xs font-bold text-gray-500 mb-6">+ Setup inicial: R$ 349,00 (parcela única)</p>
                <a
                  href={`${WA_BASE}${MSGS.basic_recorrente}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-brand-dark text-white font-black rounded-[1.2rem] text-sm hover:scale-105 transition-transform uppercase tracking-widest shadow-lg flex items-center justify-center"
                >
                  ASSINAR PLANO BASIC
                </a>
              </div>
            </div>

            {/* PLANO BASIC À VISTA */}
            <div className="bg-gradient-to-br from-[#00E6A8] via-[#00CFFF] to-[#009fb7] rounded-[3rem] p-8 text-brand-dark shadow-2xl flex flex-col items-center text-center relative group transition-all duration-500 hover:scale-[1.02] border-t-8 border-white">
              <span className="text-brand-dark/60 font-bold tracking-widest text-xs mb-6 uppercase">PLANO BASIC — À VISTA</span>
              <div className="flex flex-col items-center mb-8">
                <span className="text-brand-dark/70 font-bold uppercase text-[10px] tracking-widest mb-1">PAGAMENTO ÚNICO</span>
                <span className="text-2xl md:text-3xl lg:text-3xl font-black mb-1 tracking-tighter whitespace-nowrap">R$ 3.790,00</span>
                <span className="text-brand-dark/70 font-bold uppercase text-[10px] tracking-widest">à vista via Pix</span>
              </div>

              <ul className="mb-10 space-y-4 w-full text-left max-w-[260px]">
                {[
                  "Economia no valor total",
                  "Acesso completo ao Easy Flow",
                  "Sistema pronto para uso"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-sm">
                    <CheckCircle2 size={18} className="text-white shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto w-full">
                <p className="text-xs font-bold text-brand-dark/60 mb-6">+ Setup: R$ 349,00 (parcela única)</p>
                <a
                  href={`${WA_BASE}${MSGS.basic_avista}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-white text-brand-dark font-black rounded-[1.2rem] text-sm hover:scale-105 transition-transform uppercase tracking-widest shadow-lg flex items-center justify-center"
                >
                  ASSINAR À VISTA
                </a>
              </div>
            </div>

            {/* PLANO PREMIUM RECORRENTE */}
            <div className="bg-white rounded-[3rem] p-8 text-brand-dark shadow-2xl flex flex-col items-center text-center group transition-all duration-500 hover:scale-[1.02] border-t-8 border-brand-blue">
              <span className="text-gray-400 font-bold tracking-widest text-xs mb-6 uppercase">PLANO PREMIUM</span>
              <div className="flex flex-col items-center mb-8">
                <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-1">ASSINATURA RECORRENTE</span>
                <span className="text-2xl md:text-3xl lg:text-3xl font-black mb-1 tracking-tighter whitespace-nowrap">
                   <span className="text-xs align-top mr-1">12x</span>R$ 439,00
                </span>
                <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">por mês via Pix ou boleto</span>
              </div>

              <ul className="mb-10 space-y-4 w-full text-left max-w-[260px]">
                {[
                  "Todos os recursos do Basic",
                  "Backup externo de dados",
                  "Mais segurança e estabilidade"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-sm">
                    <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto w-full">
                <p className="text-xs font-bold text-gray-500 mb-6">+ Setup inicial: R$ 349,00 (parcela única)</p>
                <a
                  href={`${WA_BASE}${MSGS.premium_recorrente}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-brand-dark text-white font-black rounded-[1.2rem] text-sm hover:scale-105 transition-transform uppercase tracking-widest shadow-lg flex items-center justify-center"
                >
                  ASSINAR PLANO PREMIUM
                </a>
              </div>
            </div>

            {/* PLANO PREMIUM À VISTA */}
            <div className="bg-gradient-to-br from-[#00E6A8] via-[#00CFFF] to-[#009fb7] rounded-[3rem] p-8 text-brand-dark shadow-2xl flex flex-col items-center text-center relative group transition-all duration-500 hover:scale-[1.02] border-t-8 border-white">
              <span className="text-brand-dark/70 font-bold tracking-widest text-xs mb-6 uppercase">PLANO PREMIUM — À VISTA</span>
              <div className="flex flex-col items-center mb-8">
                <span className="text-brand-dark/70 font-bold uppercase text-[10px] tracking-widest mb-1">PAGAMENTO ÚNICO</span>
                <span className="text-2xl md:text-3xl lg:text-3xl font-black mb-1 tracking-tighter whitespace-nowrap">R$ 4.390,00</span>
                <span className="text-brand-dark/70 font-bold uppercase text-[10px] tracking-widest">à vista via Pix</span>
              </div>

              <ul className="mb-10 space-y-4 w-full text-left max-w-[260px]">
                {[
                  "Economia no valor total",
                  "Recursos Premium + Backup",
                  "Ideal para operações robustas"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-sm">
                    <CheckCircle2 size={18} className="text-white shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto w-full">
                <p className="text-xs font-bold text-brand-dark/60 mb-6">+ Setup: R$ 399,00 (parcela única)</p>
                <a
                  href={`${WA_BASE}${MSGS.premium_avista}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-white text-brand-dark font-black rounded-[1.2rem] text-sm hover:scale-105 transition-transform uppercase tracking-widest shadow-lg flex items-center justify-center"
                >
                  ASSINAR À VISTA
                </a>
              </div>
            </div>
          </div>

          <div className="mb-20 max-w-3xl mx-auto">
            <p className="text-gray-400 text-lg italic leading-relaxed">
              Sem taxas ocultas. Transparência total. Pagamentos em reais. Planos anuais com cobrança recorrente via Pix ou boleto. Opção de pagamento à vista via Pix.
            </p>
          </div>

          {/* Botão de CTA Ajustado para Mobile */}
          <a
            href={`${WA_BASE}${MSGS.gestao}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 md:gap-6 px-8 py-5 md:px-16 md:py-8 bg-brand-gradient text-brand-dark font-black text-lg md:text-2xl lg:text-3xl rounded-full cta-button shadow-2xl group transition-all uppercase"
          >
            QUERO ORGANIZAR MINHA GESTÃO
            <ArrowRight size={24} className="md:w-8 md:h-8 group-hover:translate-x-3 transition-transform" />
          </a>
        </div>
      </section>

      {/* FAQ Section - Novo Bloco */}
      <section id="faq" className="py-24 bg-brand-dark/30 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Ficou com alguma dúvida?</h2>
            <p className="text-xl text-gray-400">Entenda os detalhes de como o Easy Flow se adapta ao seu negócio.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-card rounded-2xl overflow-hidden transition-all duration-300">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <HelpCircle className={`text-brand-green transition-transform duration-300 ${activeFaq === idx ? 'scale-110' : ''}`} size={24} />
                    <span className="text-lg md:text-xl font-bold">{faq.q}</span>
                  </div>
                  <ChevronDown 
                    className={`text-gray-500 transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 text-brand-blue' : ''}`} 
                    size={24} 
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${activeFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-6 pt-0 text-gray-400 text-lg leading-relaxed border-t border-white/5 mt-0">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Final Version matching reference screenshot */}
      <footer className="py-16 bg-[#050f15] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Footer Left: New Logo and Copyright */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <img 
              src="https://i.ibb.co/Ng6v7968/patitour-45.png" 
              alt="Easy Byz Creator" 
              className="h-10 md:h-12 w-auto" 
            />
            <p className="text-gray-500 text-sm">
              © 2026 Easy Byz Creator. Todos os direitos reservados.
            </p>
          </div>
          
          {/* Footer Right: Support and Prominent Email */}
          <div className="flex flex-col items-center md:items-end">
            <span className="text-gray-400 text-sm font-medium mb-1">
              Suporte & Consultoria
            </span>
            <a 
              href="mailto:contato@easybyzcreator.com" 
              className="text-brand-blue font-bold text-2xl md:text-3xl lg:text-4xl hover:brightness-110 transition-all"
            >
              contato@easybyzcreator.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;