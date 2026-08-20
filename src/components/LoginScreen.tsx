import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, UserPlus, LogIn, User } from 'lucide-react';
import { storageService } from '../services/storageService';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

type AuthMode = 'login' | 'register';

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setErrorMessage('');
    setSuccessMessage('');
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsSubmitting(true);

    try {
      if (mode === 'register') {
        if (password !== confirmPassword) {
          setErrorMessage('As senhas não coincidem.');
          return;
        }
        if (password.length < 6) {
          setErrorMessage('A senha deve ter no mínimo 6 caracteres.');
          return;
        }
        await storageService.register(name, email, password);
        setSuccessMessage('Conta criada com sucesso! Faça login para continuar.');
        switchMode('login');
      } else {
        await storageService.login(email, password);
        onLoginSuccess();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Ocorreu um erro. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLogin = mode === 'login';

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">

        {/* Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl space-y-6">

          {/* Header */}
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl mx-auto shadow-lg shadow-indigo-600/30">
              F
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">FreeCRM</h2>
            <p className="text-xs text-zinc-400">
              {isLogin ? 'Digite suas credenciais para acessar o painel' : 'Crie sua conta para começar a usar o FreeCRM'}
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isLogin
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <LogIn className="h-3.5 w-3.5" />
              Entrar
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                !isLogin
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              Cadastrar
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name field — only for register */}
            {!isLogin && (
              <div className="space-y-1 text-left">
                <label className="text-xs font-semibold text-zinc-300">Nome completo</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="space-y-1 text-left">
              <label className="text-xs font-semibold text-zinc-300">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1 text-left">
              <label className="text-xs font-semibold text-zinc-300">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Confirm Password — only for register */}
            {!isLogin && (
              <div className="space-y-1 text-left">
                <label className="text-xs font-semibold text-zinc-300">Confirmar senha</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
            >
              <span>
                {isSubmitting
                  ? isLogin ? 'Entrando...' : 'Criando conta...'
                  : isLogin ? 'Entrar no Sistema' : 'Criar Conta'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Feedback messages */}
            {errorMessage && (
              <p className="text-xs text-rose-400 text-center">{errorMessage}</p>
            )}
            {successMessage && (
              <p className="text-xs text-emerald-400 text-center">{successMessage}</p>
            )}
            {isLogin && !errorMessage && !successMessage && (
              <p className="text-[11px] text-zinc-500 text-center">
                Credenciais de teste:{' '}
                <span className="text-zinc-300">admin@email.com</span> /{' '}
                <span className="text-zinc-300">admin123</span>
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
