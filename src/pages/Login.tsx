import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

interface Props {
  onLoginSuccess: (token: string, userData: any) => void;
  theme?: {
    logo_url?: string;
    company_name?: string;
  };
}

const Login: React.FC<Props> = ({ onLoginSuccess, theme }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  // Estados de control y feedback visual
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Por favor, ingresa tu correo y contraseña.');
      return;
    }

    try {
      setLoading(true);
      
      // Petición real al endpoint /login de Laravel Sanctum
      const response = await api.post('/login', {
        email: email.trim(),
        password: password
      });

      const { token, user } = response.data;

      // Persistencia segura en el navegador
      localStorage.setItem('vicnell_auth_token', token);
      localStorage.setItem('vicnell_user_data', JSON.stringify(user));

      // Notificamos al estado global y redirigimos
      onLoginSuccess(token, user);
      navigate('/', { replace: true });

    } catch (err: any) {
      console.error('Error de acceso:', err);
      if (err.response && err.response.status === 401) {
        setError('Las credenciales proporcionadas son incorrectas.');
      } else if (err.response && err.response.status === 422) {
        setError('Datos de acceso inválidos. Verifica el formato.');
      } else {
        setError('No se pudo conectar con el servidor de Vicnell.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-4 font-sans antialiased selection:bg-orange-500 selection:text-white">
      
      {/* Fondo decorativo con círculos difuminados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10 bg-orange-600"
          style={{ background: 'var(--color-primary, #3cbd98)' }} 
        />
        <div 
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-10 bg-emerald-500"
          style={{ background: 'var(--color-secondary, #3cbd98)' }} 
        />
      </div>

      <div className="w-full max-w-sm relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 transition-all duration-300">
          
          {/* Cabecera del Tarjetón */}
          <div className="text-center mb-8">
            {theme?.logo_url ? (
              <img src={theme.logo_url} alt={theme.company_name ?? 'Logo'} className="h-12 mx-auto mb-3 object-contain" />
            ) : (
              <div 
                className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center text-white text-xl font-extrabold shadow-md"
                style={{ background: 'var(--color-primary, #3cbd98)' }}
              >
                VN
              </div>
            )}
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              {theme?.company_name ?? 'Sistema Vicnell'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">Ingresa tus credenciales para continuar</p>
          </div>

          {/* Formulario de Acceso */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Input Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                Correo electrónico
              </label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required
                  disabled={loading}
                  placeholder="admin@vicnell.com"
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-gray-50/50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-150 disabled:opacity-50" 
                />
              </div>
            </div>

            {/* Input Contraseña */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                Contraseña
              </label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  required
                  disabled={loading}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 text-sm bg-gray-50/50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-150 disabled:opacity-50" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none transition"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
            </div>

            {/* Alerta de Error */}
            {error && (
              <div className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 animate-shake">
                <svg className="w-4 h-4 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Botón de Submit */}
            <button 
              type="submit" 
              disabled={loading}
              style={{ background: 'var(--color-primary, #3cbd98)' }}
              className="w-full bg-orange-600 py-2.5 px-4 rounded-lg text-sm font-semibold text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 flex items-center justify-center gap-2 disabled:opacity-60 transition duration-200 shadow-sm mt-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>Ingresando al sistema…</span>
                </>
              ) : (
                'Ingresar'
              )}
            </button>
          </form>

        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          Sistema Comercial — Vicnell · 2026
        </p>
      </div>
    </div>
  );
};

export default Login;