import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Volume2, VolumeX, X, Plus, Minus, Music } from 'lucide-react-native';
import { useAudio } from '../contexts/AudioContext'; 

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function SettingsModal({ visible, onClose }: SettingsModalProps) {
  // 🎵 Puxando as funções reais do seu contexto de música
  const { isPlaying, toggleMusic, volume, setVolume } = useAudio();

  // Funções seguras para alterar o volume (de 0.0 a 1.0)
  const handleVolumeUp = () => {
    if (volume < 1.0) setVolume(Math.min(volume + 0.1, 1.0));
  };

  const handleVolumeDown = () => {
    if (volume > 0.0) setVolume(Math.max(volume - 0.1, 0.0));
  };

  // Calcula a porcentagem para exibir na tela (Ex: 0.5 vira 50%)
  const volumePercentage = Math.round(volume * 100);

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          
          {/* BOTÃO DE FECHAR */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X color="#FFCA28" size={28} strokeWidth={3} />
          </TouchableOpacity>

          <Text style={styles.title}>CONFIGURAÇÕES</Text>

          {/* LIGA / DESLIGA MÚSICA */}
          <View style={styles.settingRow}>
            <View style={styles.iconLabel}>
              <Music color="#2196F3" size={28} />
              <Text style={styles.settingText}>Música de Fundo</Text>
            </View>
            <TouchableOpacity 
              style={[styles.toggleButton, isPlaying ? styles.toggleOn : styles.toggleOff]}
              onPress={toggleMusic}
            >
              <Text style={styles.toggleButtonText}>
                {isPlaying ? 'LIGADA' : 'DESLIGADA'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* CONTROLE DE VOLUME */}
          <View style={styles.volumeContainer}>
            <Text style={styles.settingText}>Volume: {volumePercentage}%</Text>
            <View style={styles.volumeControls}>
              <TouchableOpacity 
                style={[styles.circleButton, volume <= 0.0 && styles.disabledButton]} 
                onPress={handleVolumeDown}
                disabled={volume <= 0.0}
              >
                <Minus color="#FFF" size={24} strokeWidth={3} />
              </TouchableOpacity>

              <View style={styles.volumeIconWrapper}>
                {volume === 0 ? (
                  <VolumeX color="#E53935" size={32} />
                ) : (
                  <Volume2 color="#4CAF50" size={32} />
                )}
              </View>

              <TouchableOpacity 
                style={[styles.circleButton, volume >= 1.0 && styles.disabledButton]} 
                onPress={handleVolumeUp}
                disabled={volume >= 1.0}
              >
                <Plus color="#FFF" size={24} strokeWidth={3} />
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Fundo escuro transparente
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: '85%',
    backgroundColor: '#FFF',
    borderRadius: 30,
    padding: 25,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFCA28',
    elevation: 10,
  },
  closeButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#FFF8E1',
    borderRadius: 20,
    padding: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1E88E5',
    marginBottom: 30,
    marginTop: 10,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 20,
    marginBottom: 20,
  },
  iconLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  toggleButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 15,
  },
  toggleOn: {
    backgroundColor: '#4CAF50',
  },
  toggleOff: {
    backgroundColor: '#E53935',
  },
  toggleButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  volumeContainer: {
    width: '100%',
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
  },
  volumeControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    gap: 20,
  },
  circleButton: {
    backgroundColor: '#2196F3',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: '#B0BEC5',
  },
  volumeIconWrapper: {
    width: 60,
    alignItems: 'center',
  }
});