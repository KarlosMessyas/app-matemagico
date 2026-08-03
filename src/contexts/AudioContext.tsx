import React, { createContext, useContext, useEffect, useState } from 'react';
import { Audio } from 'expo-av';

// 🛠️ 1. Atualizamos a Interface com o que o SettingsModal precisa
interface AudioContextType {
  isPlaying: boolean;
  volume: number;              // 👈 Guardar o número atual do volume
  toggleMusic: () => Promise<void>; // 👈 Função liga/desliga unificada
  playMusic: () => Promise<void>;
  pauseMusic: () => Promise<void>;
  setVolume: (volume: number) => Promise<void>;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.3); // 👈 Estado do React para monitorar o volume (padrão 0.3)

  useEffect(() => {
    async function loadAudio() {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });

        const { sound: playbackObject } = await Audio.Sound.createAsync(
          require('../../assets/audio/kids-bg-music.mp3'),
          { 
            shouldPlay: true, 
            isLooping: true,  
            volume: volume // 👈 Usa o nosso valor de estado inicial
          }
        );

        setSound(playbackObject);
        setIsPlaying(true);
      } catch (error) {
        console.error("Erro ao carregar música ambiente:", error);
      }
    }

    loadAudio();

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  const playMusic = async () => {
    if (sound && !isPlaying) {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  const pauseMusic = async () => {
    if (sound && isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  };

  // 🛠️ 2. Criamos a função toggleMusic exigida pelo Modal
  const toggleMusic = async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
    } else {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  // 🛠️ 3. Atualizamos o setVolume para mudar o som do celular E atualizar o estado do React
  const setVolume = async (newVolume: number) => {
    setVolumeState(newVolume); // Atualiza o estado visual para o Modal saber o valor
    if (sound) {
      await sound.setVolumeAsync(newVolume); // Modifica o volume real do áudio
    }
  };

  return (
    // 🛠️ 4. Passamos o volume e a função toggleMusic no Provider
    <AudioContext.Provider value={{ isPlaying, volume, toggleMusic, playMusic, pauseMusic, setVolume }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio deve ser usado dentro de um AudioProvider');
  }
  return context;
}