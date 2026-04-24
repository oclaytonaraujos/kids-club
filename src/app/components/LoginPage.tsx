import { useState } from 'react';
import { ArrowLeft, User, Lock, LogIn, Target, Sparkles, Shield, Zap, Eye, EyeOff, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import logo from '../../assets/983eabfa59a70b0779475fe9930007a8dbc6f21b.png';
import { supabase } from '../../lib/supabase';

interface LoginPageProps {
  onBack: () => void;
}

// Formata CPF: 00000000000 → 000.000.000-00
function formatCpf(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

// Remove pontuação do CPF → somente dígitos
function cpfDigits(cpf: string): string {
  return cpf.replace(/\D/g, '');
}

// Valida CPF com algoritmo dos dígitos verificadores
function isValidCpf(cpf: string): boolean {
  const digits = cpfDigits(cpf);
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false; // todos iguais (ex: 111.111.111-11)

  // Primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(digits[i]) * (10 - i);
  let rem = (sum * 10) % 11;
  if (rem >= 10) rem = 0;
  if (rem !== parseInt(digits[9])) return false;

  // Segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(digits[i]) * (11 - i);
  rem = (sum * 10) % 11;
  if (rem >= 10) rem = 0;
  return rem === parseInt(digits[10]);
}

// Converte CPF para o email interno usado no Supabase Auth
function cpfToEmail(cpf: string): string {
  return `${cpfDigits(cpf)}@kidsclub.local`;
}

export function LoginPage({ onBack }: LoginPageProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'student' | 'teacher' | 'admin'>('student');
  // Para aluno/professor usamos CPF; para admin usamos email
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [isSendingReset, setIsSendingReset] = useState(false);

  const usesCpf = activeTab === 'student' || activeTab === 'teacher';

  const tabConfig = {
    student: {
      label: 'Aluno',
      icon: Sparkles,
      gradient: 'from-[#00D9FF] to-[#5DD9E8]',
      color: '#00D9FF',
      bgGlow: 'from-[#00D9FF]/20 to-[#5DD9E8]/20',
    },
    teacher: {
      label: 'Professor',
      icon: Shield,
      gradient: 'from-[#FFB84D] to-[#FF9800]',
      color: '#FFB84D',
      bgGlow: 'from-[#FFB84D]/20 to-[#FF9800]/20',
    },
    admin: {
      label: 'Admin',
      icon: Zap,
      gradient: 'from-[#FF1B8D] to-[#A020F0]',
      color: '#FF1B8D',
      bgGlow: 'from-[#FF1B8D]/20 to-[#A020F0]/20',
    },
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let loginEmail: string;
      let loginPassword: string;

      if (usesCpf) {
        const digits = cpfDigits(cpf);
        if (!isValidCpf(cpf)) {
          toast.error('CPF inválido. Verifique os dígitos e tente novamente.');
          setIsLoading(false);
          return;
        }
        loginEmail = cpfToEmail(digits);
        loginPassword = password || digits; // senha padrão é o CPF no primeiro acesso
      } else {
        loginEmail = email;
        loginPassword = password;
      }

      const { error, data } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) {
        toast.error(usesCpf ? 'CPF ou senha incorretos' : 'Email ou senha incorretos');
        setIsLoading(false);
        return;
      }

      // Busca o perfil diretamente para garantir o role correto (evita race condition com o AuthContext)
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      toast.success('Login realizado com sucesso!');

      const role = profile?.role ?? 'student';
      const paths: Record<string, string> = {
        admin: '/dashboard/admin',
        teacher: '/dashboard/professor',
        student: '/dashboard/aluno',
      };
      navigate(paths[role] ?? '/dashboard');
    } catch {
      toast.error('Erro ao realizar login. Tente novamente.');
    }

    setIsLoading(false);
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setIsSendingReset(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail);
      if (error) {
        toast.error('Erro ao enviar email de redefinição. Verifique o endereço.');
      } else {
        toast.success('Email de redefinição enviado! Verifique sua caixa de entrada.');
        setShowForgotPassword(false);
        setForgotEmail('');
      }
    } catch {
      toast.error('Erro ao enviar email. Tente novamente.');
    }
    setIsSendingReset(false);
  };

  const handleForgotPasswordClick = () => {
    if (usesCpf) {
      toast.info('Para redefinir sua senha, entre em contato com a administração do Kids Club.');
    } else {
      setShowForgotPassword(true);
    }
  };

  const currentConfig = tabConfig[activeTab];
  const CurrentIcon = currentConfig.icon;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        {/* Animated Orbs */}
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF]/30 to-[#5DD9E8]/30 rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, -100, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FF1B8D]/30 to-[#A020F0]/30 rounded-full blur-3xl"
          animate={{ x: [0, -100, 0], y: [0, 100, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-[#FFB84D]/20 to-[#B4E800]/20 rounded-full blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Back Button */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Button
              variant="ghost"
              onClick={onBack}
              className="mb-8 text-white hover:bg-white/10 backdrop-blur-sm border border-white/10"
            >
              <ArrowLeft size={18} className="mr-2" />
              Voltar ao Site
            </Button>
          </motion.div>

          {/* Login Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${currentConfig.bgGlow} blur-3xl opacity-60 rounded-3xl`} />

            <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-r ${currentConfig.gradient} opacity-20 rounded-3xl`} />

              <div className="relative p-8">
                {/* Logo & Welcome */}
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                    className="inline-block mb-6"
                  >
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${currentConfig.gradient} blur-xl opacity-60 rounded-full`} />
                      <img src={logo} alt="Kids Club" className="h-20 w-auto mx-auto relative z-10" />
                    </div>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-3xl font-bold text-white mb-2"
                  >
                    Bem-vindo de volta!
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-white/70"
                  >
                    Acesse sua área exclusiva
                  </motion.p>
                </div>

                {/* Role Tabs */}
                <div className="flex gap-2 mb-8 p-1 bg-black/20 rounded-2xl backdrop-blur-sm">
                  {(Object.keys(tabConfig) as Array<keyof typeof tabConfig>).map((tab, index) => {
                    const config = tabConfig[tab];
                    const Icon = config.icon;
                    return (
                      <motion.button
                        key={tab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        onClick={() => {
                          setActiveTab(tab);
                          setCpf('');
                          setEmail('');
                          setPassword('');
                          setShowForgotPassword(false);
                        }}
                        className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                          activeTab === tab
                            ? `bg-gradient-to-r ${config.gradient} text-white shadow-lg`
                            : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                        }`}
                      >
                        <Icon size={16} />
                        <span className="text-sm">{config.label}</span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Forgot Password Form (admin only) */}
                <AnimatePresence>
                  {showForgotPassword && (
                    <motion.form
                      key="forgot"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleForgotPassword}
                      className="mb-6 p-4 bg-black/30 rounded-xl border border-white/10 space-y-4"
                    >
                      <p className="text-white/80 text-sm font-medium">Redefinir senha</p>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                        <input
                          type="email"
                          value={forgotEmail}
                          onChange={(e) => setForgotEmail(e.target.value)}
                          placeholder="seu@email.com"
                          required
                          className="w-full pl-9 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-all"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          disabled={isSendingReset}
                          className={`flex-1 py-2 rounded-xl text-white text-sm font-semibold bg-gradient-to-r ${currentConfig.gradient} disabled:opacity-50`}
                        >
                          {isSendingReset ? 'Enviando...' : 'Enviar link'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowForgotPassword(false)}
                          className="px-4 py-2 rounded-xl text-white/60 text-sm hover:text-white/80 hover:bg-white/5 transition-colors"
                        >
                          Cancelar
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Login Form */}
                <AnimatePresence mode="wait">
                  <motion.form
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleLogin}
                    className="space-y-5"
                  >
                    {/* CPF / Email Input */}
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        <User size={16} className="inline mr-2" />
                        {usesCpf ? 'CPF' : 'Email'}
                      </label>
                      <div className="relative">
                        {usesCpf ? (
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cpf}
                            onChange={(e) => setCpf(formatCpf(e.target.value))}
                            placeholder="000.000.000-00"
                            required
                            maxLength={14}
                            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
                          />
                        ) : (
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu@email.com"
                            required
                            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
                          />
                        )}
                      </div>
                    </div>

                    {/* Password Input */}
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        <Lock size={16} className="inline mr-2" />
                        Senha
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    {/* Forgot Password */}
                    <div className="flex justify-end text-sm">
                      <button
                        type="button"
                        onClick={handleForgotPasswordClick}
                        className={`bg-gradient-to-r ${currentConfig.gradient} bg-clip-text text-transparent hover:opacity-80 transition-opacity`}
                      >
                        Esqueceu a senha?
                      </button>
                    </div>

                    {/* Login Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r ${currentConfig.gradient} hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                      {isLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            <Zap size={18} />
                          </motion.div>
                          <span>Entrando...</span>
                        </>
                      ) : (
                        <>
                          <LogIn size={18} />
                          <span>Entrar</span>
                        </>
                      )}
                    </button>

                    {/* Credenciais / Dica */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                      className="mt-6 p-4 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-xl border border-white/10"
                    >
                      <p className="text-white/70 mb-2 flex items-center gap-2 text-sm">
                        <Target size={16} className={`bg-gradient-to-r ${currentConfig.gradient} bg-clip-text text-transparent`} />
                        <span className="font-medium">
                          {usesCpf ? 'Acesso inicial:' : 'Credenciais de Demonstração:'}
                        </span>
                      </p>
                      <div className="space-y-1 text-sm">
                        {usesCpf ? (
                          <>
                            <p className="text-white/60">
                              Login: <code className="bg-black/30 px-2 py-1 rounded text-white/90 ml-1">seu CPF</code>
                            </p>
                            <p className="text-white/60">
                              Senha: <code className="bg-black/30 px-2 py-1 rounded text-white/90 ml-1">seu CPF</code>
                            </p>
                            <p className="text-white/40 text-xs mt-1">Altere a senha após o primeiro acesso</p>
                          </>
                        ) : (
                          <>
                            <p className="text-white/60">
                              Email: <code className="bg-black/30 px-2 py-1 rounded text-white/90 ml-1">admin@demo.com</code>
                            </p>
                            <p className="text-white/60">
                              Senha: <code className="bg-black/30 px-2 py-1 rounded text-white/90 ml-1">demo123</code>
                            </p>
                          </>
                        )}
                      </div>
                    </motion.div>
                  </motion.form>
                </AnimatePresence>

                {/* Footer Link */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="mt-8 text-center text-sm text-white/60"
                >
                  <p>
                    Não tem conta?{' '}
                    <a
                      onClick={onBack}
                      className={`bg-gradient-to-r ${currentConfig.gradient} bg-clip-text text-transparent hover:opacity-80 transition-opacity cursor-pointer font-medium`}
                    >
                      Agende uma aula experimental
                    </a>
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-8 flex items-center justify-center gap-4 text-white/40 text-xs"
          >
            <CurrentIcon size={14} />
            <span>Portal {currentConfig.label} Kids Club</span>
            <div className="w-1 h-1 rounded-full bg-white/40" />
            <span>Itumbiara/GO</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
