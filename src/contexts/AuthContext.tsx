import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Profile {
  id: number;
  level: number;
  age: number;
  autismLevel: number;
  hyperfocus: string;
  avatar: string;
  themeColor: string;
  fontSize: string;
  soundSensitivity: boolean;
  colorSensitivity: boolean;
  userId: number;
}

// 📊 Novas interfaces para o Desempenho Real
export interface CategoryStat {
  played: number;
  correct: number;
}

export interface UserProgress {
  stars: number;
  missionsCompleted: number;
  stats: {
    COUNTING: CategoryStat;
    OPERATIONS: CategoryStat;
    SEQUENCE: CategoryStat;
    COMPARISON: CategoryStat;
    SHAPES: CategoryStat;
  };
}

interface AuthContextData {
  signed: boolean;
  token: string | null;
  user: User | null;
  profile: Profile | null;
  progress: UserProgress; // 👈 Disponibiliza o progresso para o Dashboard
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  registerMissionResult: (type: string, totalQuestions: number, correctAnswers: number) => Promise<void>; // 👈 Salva o desempenho
  loading: boolean;
}

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
function b64Decode(input: string) {
  let str = input.replace(/=+$/, '');
  let output = '';
  if (str.length % 4 === 1) {
    throw new Error("Invalid base64 string");
  }
  let r1 = 0;
  for (
    let bc = 0, bs = 0, r2, idx = 0;
    (r2 = str.charAt(idx++));
    ~r2 && ((r1 = bc % 4 ? r1 * 64 + r2 : r2), bc++ % 4)
      ? (output += String.fromCharCode(255 & (r1 >> ((-2 * bc) & 6))))
      : 0
  ) {
    r2 = chars.indexOf(r2);
  }
  return output;
}

function decodeJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const rawPayload = b64Decode(base64);
    return JSON.parse(rawPayload);
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// Estado inicial padrão para reset seguro
const initialProgress: UserProgress = {
  stars: 0,
  missionsCompleted: 0,
  stats: {
    COUNTING: { played: 0, correct: 0 },
    OPERATIONS: { played: 0, correct: 0 },
    SEQUENCE: { played: 0, correct: 0 },
    COMPARISON: { played: 0, correct: 0 },
    SHAPES: { played: 0, correct: 0 },
  }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [progress, setProgress] = useState<UserProgress>(initialProgress);
  const [loading, setLoading] = useState(true);

  async function loadUserDataAndProfile(authToken: string) {
    try {
      const payload = decodeJwt(authToken);
      if (!payload || !payload.sub) {
        throw new Error('JWT payload inválido');
      }
      
      const email = payload.sub;
      const usersResponse = await api.get('/users');
      const allUsers = usersResponse.data.data;
      const loggedUser = allUsers.find((u: User) => u.email === email);
      
      if (!loggedUser) {
        throw new Error('Usuário não encontrado');
      }
      
      setUser(loggedUser);
      
      try {
        const profileResponse = await api.get(`/profiles/user/${loggedUser.id}`);
        const fetchedProfile = profileResponse.data.data;
        setProfile(fetchedProfile);

        // 📥 Carrega o progresso local salvo para este perfil específico
        if (fetchedProfile) {
          const savedProgress = await AsyncStorage.getItem(`@Matemagico:progress:${fetchedProfile.id}`);
          if (savedProgress) {
            setProgress(JSON.parse(savedProgress));
          } else {
            setProgress(initialProgress);
          }
        }
      } catch (profileError: any) {
        if (profileError.response && profileError.response.status === 404) {
          setProfile(null);
          setProgress(initialProgress);
        } else {
          console.error('Erro ao buscar perfil:', profileError);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar dados do usuário:', error);
      await signOut();
    }
  }

  useEffect(() => {
    async function loadStorageData() {
      const storagedToken = await AsyncStorage.getItem('@Matemagico:token');

      if (storagedToken) {
        api.defaults.headers.common['Authorization'] = `Bearer ${storagedToken}`;
        setToken(storagedToken);
        await loadUserDataAndProfile(storagedToken);
      }
      setLoading(false);
    }

    loadStorageData();
  }, []);

  async function signIn(email: string, password: string) {
    try {
      const response = await api.post('/auth/login', { email, password });
      const newToken = response.data.data.token;

      await AsyncStorage.setItem('@Matemagico:token', newToken);
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      setToken(newToken);
      
      await loadUserDataAndProfile(newToken);
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    }
  }

  async function signOut() {
    await AsyncStorage.removeItem('@Matemagico:token');
    delete api.defaults.headers.common['Authorization'];
    setToken(null);
    setUser(null);
    setProfile(null);
    setProgress(initialProgress);
  }

  async function refreshProfile() {
    if (!user) return;
    try {
      const profileResponse = await api.get(`/profiles/user/${user.id}`);
      setProfile(profileResponse.data.data);
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        setProfile(null);
      } else {
        console.error('Erro ao recarregar perfil:', error);
      }
    }
  }

  // 📈 Função Centralizadora do Desempenho e de Regras de Negócio (Level Up)
  async function registerMissionResult(type: string, totalQuestions: number, correctAnswers: number) {
    if (!profile) return;

    const validTypes = ['COUNTING', 'OPERATIONS', 'SEQUENCE', 'COMPARISON', 'SHAPES'];
    if (!validTypes.includes(type)) return;

    // 1. Calcula as novas métricas de acerto
    const currentCategory = progress.stats[type as keyof typeof progress.stats] || { played: 0, correct: 0 };
    const updatedStats = {
      ...progress.stats,
      [type]: {
        played: currentCategory.played + totalQuestions,
        correct: currentCategory.correct + correctAnswers,
      }
    };

    // 2. Calcula as novas estrelas adquiridas (Ex: 10 estrelas por acerto)
    const extraStars = correctAnswers * 10;
    const newStars = progress.stars + extraStars;
    const newMissionsCompleted = progress.missionsCompleted + 1;

    const newProgress: UserProgress = {
      stars: newStars,
      missionsCompleted: newMissionsCompleted,
      stats: updatedStats
    };

    // 3. Atualiza o Estado Global e o AsyncStorage local
    setProgress(newProgress);
    await AsyncStorage.setItem(`@Matemagico:progress:${profile.id}`, JSON.stringify(newProgress));

    // 4. Regra de Level Up Baseada no Desempenho Real (Estrelas)
    let nextLevel = profile.level;
    if (newStars >= 100 && profile.level === 1) nextLevel = 2;
    if (newStars >= 250 && profile.level === 2) nextLevel = 3;

    // Se a criança atingir os pontos, atualiza o nível dela em tempo real no app e no banco
    if (nextLevel !== profile.level) {
      try {
        // Atualiza na API para persistir no banco de dados definitivo
        await api.put(`/profiles/${profile.id}`, { ...profile, level: nextLevel });
        setProfile(prev => prev ? { ...prev, level: nextLevel } : null);
      } catch (error) {
        console.error('Erro ao salvar novo nível no banco:', error);
        // Fallback: Atualiza pelo menos local para a criança não travar
        setProfile(prev => prev ? { ...prev, level: nextLevel } : null);
      }
    }
  }

  return (
    <AuthContext.Provider value={{ 
      signed: !!token, 
      token, 
      user, 
      profile, 
      progress, // 👈 Exportado
      signIn, 
      signOut, 
      refreshProfile, 
      registerMissionResult, // 👈 Exportado
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  return context;
}