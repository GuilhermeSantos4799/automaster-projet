"use client"

import { useState } from "react"
import { User, Users, Settings, ArrowRight, Home, Calendar, FileText, AlertCircle, MapPin, CheckCircle, Loader2 } from "lucide-react"

type UserProfile = "motorista" | "mecanico" | "estudante" | null

interface QuizAnswers {
  ocupacao: string
  experiencia: string
  frequencia: string
  interesse: string
  preocupacao: string
  servico: string
  orcamentos: string
  dicas: string
  veiculos: string
  email: string
}

export default function AutoMasterHome() {
  const [quizStep, setQuizStep] = useState(0)
  const [selectedProfile, setSelectedProfile] = useState<UserProfile>(null)
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({
    ocupacao: "",
    experiencia: "",
    frequencia: "",
    interesse: "",
    preocupacao: "",
    servico: "",
    orcamentos: "",
    dicas: "",
    veiculos: "",
    email: ""
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const profiles = [
    {
      id: "motorista" as const,
      title: "Sou Motorista",
      description: "Gerir o meu veículo, manutenções e encontrar oficinas",
      icon: User,
      color: "from-blue-500 to-cyan-600",
      features: ["Cadastro de veículos", "Histórico de manutenções", "Alertas automáticos", "Diagnóstico por sintomas"]
    },
    {
      id: "mecanico" as const,
      title: "Sou Mecânico/Oficina",
      description: "Gerir ordens de serviço, clientes e estoque",
      icon: Settings,
      color: "from-orange-500 to-red-600",
      features: ["Ordens de Serviço", "Gestão de clientes", "Controlo de estoque", "Dashboard financeiro"]
    },
    {
      id: "estudante" as const,
      title: "Sou Estudante",
      description: "Aprender mecânica automóvel com conteúdo técnico",
      icon: Users,
      color: "from-purple-500 to-pink-600",
      features: ["Catálogo técnico", "Vídeos educativos", "Questionários", "Diagramas elétricos"]
    }
  ]

  const handleQuizAnswer = (field: keyof QuizAnswers, value: string) => {
    setQuizAnswers(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (quizStep === 18) {
      // Iniciar análise
      setIsAnalyzing(true)
      setTimeout(() => {
        setIsAnalyzing(false)
        setQuizStep(19)
      }, 3000)
    } else if (quizStep === 22) {
      // Determinar perfil baseado nas respostas
      const profile = determineProfile()
      setSelectedProfile(profile)
    } else {
      setQuizStep(prev => prev + 1)
    }
  }

  const determineProfile = (): UserProfile => {
    if (quizAnswers.ocupacao === "Mecânico/Oficina") return "mecanico"
    if (quizAnswers.ocupacao === "Estudante/Entusiasta") return "estudante"
    return "motorista"
  }

  const renderQuizStep = () => {
    switch (quizStep) {
      case 0:
        return (
          <QuizCard
            title="Descubra o perfil que mais se encaixa com você e otimize sua experiência automotiva!"
            subtitle="Este quiz leva menos de 3 minutos!"
            ctaText="Iniciar agora!"
            onNext={nextStep}
          />
        )
      
      case 1:
        return (
          <QuizQuestion
            question="Qual sua principal ocupação?"
            options={["Motorista", "Mecânico/Oficina", "Estudante/Entusiasta"]}
            selected={quizAnswers.ocupacao}
            onSelect={(value) => handleQuizAnswer("ocupacao", value)}
            onNext={nextStep}
          />
        )
      
      case 2:
        return (
          <QuizQuestion
            question="Qual é o seu nível de experiência com veículos?"
            options={["Iniciante", "Intermediário", "Avançado"]}
            selected={quizAnswers.experiencia}
            onSelect={(value) => handleQuizAnswer("experiencia", value)}
            onNext={nextStep}
          />
        )
      
      case 3:
        return (
          <QuizQuestion
            question="Com que frequência você utiliza seu carro?"
            options={["Diariamente", "Semanalmente", "Raramente"]}
            selected={quizAnswers.frequencia}
            onSelect={(value) => handleQuizAnswer("frequencia", value)}
            onNext={nextStep}
          />
        )
      
      case 4:
        return (
          <QuizInfo
            text="Entender seu perfil nos ajuda a personalizar sua experiência. A mecânica não precisa ser complicada, estamos aqui para ajudar!"
            onNext={nextStep}
          />
        )
      
      case 5:
        return (
          <QuizQuestion
            question="Você tem interesse em aprender mais sobre mecânica automotiva?"
            options={["Sim", "Não", "Um pouco"]}
            selected={quizAnswers.interesse}
            onSelect={(value) => handleQuizAnswer("interesse", value)}
            onNext={nextStep}
          />
        )
      
      case 6:
        return (
          <QuizQuestion
            question="Qual sua maior preocupação em relação ao seu veículo?"
            options={["Manutenção preventiva", "Reparações urgentes", "Aprender a diagnosticar problemas"]}
            selected={quizAnswers.preocupacao}
            onSelect={(value) => handleQuizAnswer("preocupacao", value)}
            onNext={nextStep}
          />
        )
      
      case 7:
        return (
          <QuizQuestion
            question="Qual tipo de serviço você estaria mais interessado em utilizar na app?"
            options={["Alertas de manutenção", "Diagnóstico de problemas", "Agendamento de serviços"]}
            selected={quizAnswers.servico}
            onSelect={(value) => handleQuizAnswer("servico", value)}
            onNext={nextStep}
          />
        )
      
      case 8:
        return (
          <QuizQuestion
            question="Você gostaria de enviar fotos e vídeos para pedir orçamentos?"
            options={["Sim", "Não"]}
            selected={quizAnswers.orcamentos}
            onSelect={(value) => handleQuizAnswer("orcamentos", value)}
            onNext={nextStep}
          />
        )
      
      case 9:
        return (
          <QuizQuestion
            question="Você gostaria de receber dicas personalizadas sobre cuidados com seu carro?"
            options={["Sim", "Não"]}
            selected={quizAnswers.dicas}
            onSelect={(value) => handleQuizAnswer("dicas", value)}
            onNext={nextStep}
          />
        )
      
      case 10:
        return (
          <QuizInfo
            text="Conhecer suas preferências e necessidades facilita um atendimento mais eficiente, além de potencializar os cuidados com o seu veículo."
            onNext={nextStep}
          />
        )
      
      case 11:
        return (
          <QuizInfo
            title="Segurança no Trânsito"
            text="Cuidar do seu carro é garantir sua segurança e a de quem você ama!"
            onNext={nextStep}
          />
        )
      
      case 12:
        return (
          <QuizInfo
            title="Economia"
            text="Prevenir problemas significa menos gastos e mais economia no seu bolso."
            onNext={nextStep}
          />
        )
      
      case 13:
        return (
          <QuizInfo
            title="Conhecimento"
            text="Aprender sobre mecânica pode ser divertido e aumentar sua confiança como motorista."
            onNext={nextStep}
          />
        )
      
      case 14:
        return (
          <QuizInfo
            title="Comunidade"
            text="Ao se conectar com outros entusiastas, você poderá compartilhar experiências e dicas valiosas!"
            onNext={nextStep}
          />
        )
      
      case 15:
        return (
          <QuizInfo
            title="Empoderamento"
            text="Saber como cuidar do seu carro te dá mais liberdade e independência no dia a dia."
            onNext={nextStep}
          />
        )
      
      case 16:
        return (
          <QuizInput
            question="Para um atendimento ainda mais personalizado, nos conte: quantos veículos você possui?"
            value={quizAnswers.veiculos}
            onChange={(value) => handleQuizAnswer("veiculos", value)}
            onNext={nextStep}
            placeholder="Ex: 1, 2, 3..."
          />
        )
      
      case 17:
        return (
          <QuizInfo
            text="Nossos usuários apreciam a personalização da experiência. Um perfil bem definido pode mudar a forma como você cuida do seu carro!"
            onNext={nextStep}
          />
        )
      
      case 18:
        return (
          <QuizInput
            question="Quer receber dicas personalizadas e promoções exclusivas? Qual seu e-mail?"
            value={quizAnswers.email}
            onChange={(value) => handleQuizAnswer("email", value)}
            onNext={nextStep}
            placeholder="seu@email.com"
            ctaText="Quero dicas!"
          />
        )
      
      case 19:
        return (
          <QuizResult
            profile={determineProfile()}
            onNext={nextStep}
          />
        )
      
      case 20:
        return (
          <QuizInfo
            text="Com a sua nova configuração, você terá acesso a funcionalidades que vão desde alertas personalizados até vídeos educativos sobre mecânica!"
            onNext={nextStep}
          />
        )
      
      case 21:
        return (
          <QuizInfo
            text="Usuários que definem claramente seu perfil relatam uma experiência 80% mais satisfatória na nossa app!"
            onNext={nextStep}
          />
        )
      
      case 22:
        return (
          <QuizCard
            title="Aproveite um mês de teste grátis das nossas funcionalidades premium!"
            subtitle="Inicialize sua conta agora e comece a aproveitar todos os benefícios."
            ctaText="Ativar teste grátis!"
            onNext={nextStep}
          />
        )
      
      default:
        return null
    }
  }

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-orange-500 animate-spin mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">Analisando suas respostas...</h2>
          <p className="text-gray-400">Preparando o melhor perfil para você</p>
        </div>
      </div>
    )
  }

  if (selectedProfile) {
    return (
      <div className="min-h-screen bg-black">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <img 
                src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/1cc87f32-65bb-4abb-83e3-8ad7b91d363b.png" 
                alt="AutoMaster Logo" 
                className="w-12 h-12 object-contain"
              />
              <h1 className="text-2xl font-bold text-white">AutoMaster</h1>
            </div>
            <button
              onClick={() => {
                setSelectedProfile(null)
                setQuizStep(0)
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all"
            >
              Refazer Quiz
            </button>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedProfile === "motorista" && (
              <>
                <DashboardCard
                  icon={Home}
                  title="Meus Veículos"
                  description="Gerir cadastro e informações"
                  color="from-blue-500 to-cyan-600"
                />
                <DashboardCard
                  icon={FileText}
                  title="Histórico"
                  description="Manutenções realizadas"
                  color="from-green-500 to-emerald-600"
                />
                <DashboardCard
                  icon={AlertCircle}
                  title="Alertas"
                  description="Próximas manutenções"
                  color="from-orange-500 to-red-600"
                />
                <DashboardCard
                  icon={Settings}
                  title="Diagnóstico"
                  description="Identificar problemas"
                  color="from-purple-500 to-pink-600"
                />
                <DashboardCard
                  icon={MapPin}
                  title="Oficinas"
                  description="Encontrar próximas"
                  color="from-cyan-500 to-blue-600"
                />
                <DashboardCard
                  icon={Calendar}
                  title="Agendamentos"
                  description="Marcar serviços"
                  color="from-indigo-500 to-purple-600"
                />
              </>
            )}

            {selectedProfile === "mecanico" && (
              <>
                <DashboardCard
                  icon={FileText}
                  title="Ordens de Serviço"
                  description="Criar e gerir OS"
                  color="from-orange-500 to-red-600"
                />
                <DashboardCard
                  icon={Users}
                  title="Clientes"
                  description="Gestão de clientes"
                  color="from-blue-500 to-cyan-600"
                />
                <DashboardCard
                  icon={Settings}
                  title="Estoque"
                  description="Controlo de peças"
                  color="from-green-500 to-emerald-600"
                />
                <DashboardCard
                  icon={Calendar}
                  title="Agenda"
                  description="Agendamentos do dia"
                  color="from-purple-500 to-pink-600"
                />
                <DashboardCard
                  icon={Home}
                  title="Dashboard"
                  description="Estatísticas e faturamento"
                  color="from-cyan-500 to-blue-600"
                />
                <DashboardCard
                  icon={AlertCircle}
                  title="Aprovações"
                  description="Orçamentos pendentes"
                  color="from-indigo-500 to-purple-600"
                />
              </>
            )}

            {selectedProfile === "estudante" && (
              <>
                <DashboardCard
                  icon={FileText}
                  title="Catálogo Técnico"
                  description="Torques, medidas e fluidos"
                  color="from-purple-500 to-pink-600"
                />
                <DashboardCard
                  icon={Settings}
                  title="Diagramas"
                  description="Elétricos e mecânicos"
                  color="from-blue-500 to-cyan-600"
                />
                <DashboardCard
                  icon={Users}
                  title="Vídeos"
                  description="Aprendizagem prática"
                  color="from-orange-500 to-red-600"
                />
                <DashboardCard
                  icon={AlertCircle}
                  title="Questionários"
                  description="Testar conhecimentos"
                  color="from-green-500 to-emerald-600"
                />
                <DashboardCard
                  icon={FileText}
                  title="Peças Equivalentes"
                  description="Alternativas e compatibilidade"
                  color="from-cyan-500 to-blue-600"
                />
                <DashboardCard
                  icon={Home}
                  title="Meu Progresso"
                  description="Estatísticas de aprendizagem"
                  color="from-indigo-500 to-purple-600"
                />
              </>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="h-screen w-screen bg-black flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/1cc87f32-65bb-4abb-83e3-8ad7b91d363b.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay escuro para melhorar legibilidade */}
      <div className="absolute inset-0 bg-black/70" />
      
      {/* Logo removido */}
      
      <div className="max-w-4xl w-full relative z-10">
        {/* Quiz Steps */}
        {renderQuizStep()}

        {/* Progress Bar */}
        {quizStep > 0 && quizStep < 23 && (
          <div className="mt-8">
            <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
              <span>Progresso</span>
              <span>{Math.round((quizStep / 22) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-orange-500 to-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(quizStep / 22) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function QuizCard({ title, subtitle, ctaText, onNext }: { title: string, subtitle: string, ctaText: string, onNext: () => void }) {
  return (
    <div className="rounded-2xl p-8 text-center mt-[-120px]">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h1>
      <p className="text-xl text-gray-300 mb-8">{subtitle}</p>
      <button
        onClick={onNext}
        className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
      >
        {ctaText}
      </button>
    </div>
  )
}

function QuizQuestion({ question, options, selected, onSelect, onNext }: { 
  question: string
  options: string[]
  selected: string
  onSelect: (value: string) => void
  onNext: () => void
}) {
  return (
    <div className="bg-slate-900/90 backdrop-blur-sm border-2 border-slate-800 rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">{question}</h2>
      <div className="space-y-3 mb-6">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left ${
              selected === option
                ? "border-orange-500 bg-orange-500/10 text-white"
                : "border-slate-700 hover:border-slate-600 text-gray-300"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selected === option ? "border-orange-500 bg-orange-500" : "border-slate-600"
              }`}>
                {selected === option && <CheckCircle className="w-4 h-4 text-white" />}
              </div>
              <span className="font-medium">{option}</span>
            </div>
          </button>
        ))}
      </div>
      <button
        onClick={onNext}
        disabled={!selected}
        className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continuar
      </button>
    </div>
  )
}

function QuizInfo({ title, text, onNext }: { title?: string, text: string, onNext: () => void }) {
  return (
    <div className="bg-slate-900/90 backdrop-blur-sm border-2 border-slate-800 rounded-2xl p-8 text-center">
      {title && <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>}
      <p className="text-xl text-gray-300 mb-8 leading-relaxed">{text}</p>
      <button
        onClick={onNext}
        className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105"
      >
        Continuar
      </button>
    </div>
  )
}

function QuizInput({ question, value, onChange, onNext, placeholder, ctaText = "Continuar" }: {
  question: string
  value: string
  onChange: (value: string) => void
  onNext: () => void
  placeholder: string
  ctaText?: string
}) {
  return (
    <div className="bg-slate-900/90 backdrop-blur-sm border-2 border-slate-800 rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">{question}</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-4 bg-slate-800 border-2 border-slate-700 rounded-xl text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none mb-6"
      />
      <button
        onClick={onNext}
        disabled={!value}
        className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {ctaText}
      </button>
    </div>
  )
}

function QuizResult({ profile, onNext }: { profile: UserProfile, onNext: () => void }) {
  const profileData = {
    motorista: {
      title: "Motorista",
      description: "Você é um motorista que busca manter seu veículo em perfeito estado!",
      icon: User,
      color: "from-blue-500 to-cyan-600"
    },
    mecanico: {
      title: "Mecânico/Oficina",
      description: "Você é um profissional que precisa de ferramentas para gerir seu negócio!",
      icon: Settings,
      color: "from-orange-500 to-red-600"
    },
    estudante: {
      title: "Estudante/Entusiasta",
      description: "Você é apaixonado por mecânica e quer aprender cada vez mais!",
      icon: Users,
      color: "from-purple-500 to-pink-600"
    }
  }

  const data = profile ? profileData[profile] : profileData.motorista
  const Icon = data.icon

  return (
    <div className="bg-slate-900/90 backdrop-blur-sm border-2 border-slate-800 rounded-2xl p-8 text-center">
      <div className={`w-24 h-24 bg-gradient-to-br ${data.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl`}>
        <Icon className="w-12 h-12 text-white" />
      </div>
      <h2 className="text-3xl font-bold text-white mb-4">Seu perfil: {data.title}</h2>
      <p className="text-xl text-gray-300 mb-8">{data.description}</p>
      <p className="text-gray-400 mb-8">Você pode explorar recursos específicos para seu tipo de usuário!</p>
      <button
        onClick={onNext}
        className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105"
      >
        Continuar
      </button>
    </div>
  )
}

function DashboardCard({ 
  icon: Icon, 
  title, 
  description, 
  color 
}: { 
  icon: any
  title: string
  description: string
  color: string 
}) {
  return (
    <button className="group relative bg-slate-900/50 backdrop-blur-sm border-2 border-slate-800 hover:border-slate-700 rounded-xl p-6 text-left transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
      
      <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>

      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-red-500 transition-all duration-300">
        {title}
      </h3>

      <p className="text-sm text-gray-400">
        {description}
      </p>

      <div className="mt-4 flex items-center gap-2 text-gray-500 group-hover:text-orange-400 transition-colors">
        <span className="text-xs font-medium">Aceder</span>
        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
      </div>
    </button>
  )
}
