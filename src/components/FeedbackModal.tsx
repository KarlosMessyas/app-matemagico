import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Star } from 'lucide-react-native';
import { Audio } from 'expo-av'; 

interface FeedbackModalProps {
  visible: boolean;
  isSuccess: boolean;
  onStop: () => void;
  onAction: () => void;
}

export default function FeedbackModal({ visible, isSuccess, onStop, onAction }: FeedbackModalProps) {
  
  const starColor = isSuccess ? '#FFD147' : '#B0BEC5';
  const actionText = isSuccess ? 'PRÓXIMO' : 'TENTAR';

  const star1Anim = useRef(new Animated.Value(0)).current;
  const star2Anim = useRef(new Animated.Value(0)).current;
  const star3Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let soundObject: Audio.Sound | null = null;

    async function playSound() {
      try {
        // 👇 Agora ele escolhe o som de acordo com o resultado!
        const soundFile = isSuccess 
          ? require('../../assets/audio/success.mp3')
          : require('../../assets/audio/error.mp3'); // 👈 Coloque o nome certinho do seu arquivo de erro aqui
          
        const { sound } = await Audio.Sound.createAsync(soundFile);
        soundObject = sound;
        await sound.playAsync();
      } catch (error) {
        console.log('Não foi possível reproduzir o som:', error);
      }
    }

    if (visible) {
      playSound();

      star1Anim.setValue(0);
      star2Anim.setValue(0);
      star3Anim.setValue(0);

      Animated.stagger(150, [
        Animated.spring(star1Anim, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true }),
        Animated.spring(star2Anim, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true }),
        Animated.spring(star3Anim, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true }),
      ]).start();
    }

    return () => {
      if (soundObject) {
        soundObject.unloadAsync();
      }
    };
  }, [visible, isSuccess, star1Anim, star2Anim, star3Anim]);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          
          {isSuccess ? (
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Parabéns,</Text>
              <Text style={styles.title}>você conseguiu!</Text>
            </View>
          ) : (
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Vamos tentar</Text>
              <Text style={styles.title}>novamente!</Text>
            </View>
          )}

          <View style={styles.starsRow}>
            <Animated.View style={[styles.starWrapper, { transform: [{ scale: star1Anim }] }]}>
              <Star color={starColor} fill={starColor} size={36} />
            </Animated.View>

            <Animated.View style={[styles.starWrapper, { transform: [{ translateY: -8 }, { scale: star2Anim }] }]}>
              <Star color={starColor} fill={starColor} size={46} />
            </Animated.View>

            <Animated.View style={[styles.starWrapper, { transform: [{ scale: star3Anim }] }]}>
              <Star color={starColor} fill={starColor} size={36} />
            </Animated.View>
          </View>

          <View style={styles.buttonsRow}>
            <TouchableOpacity style={styles.buttonStop} onPress={onStop} activeOpacity={0.8}>
              <Text style={styles.buttonStopText}>PARAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonAction} onPress={onAction} activeOpacity={0.8}>
              <Text style={styles.buttonActionText}>{actionText}</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(30, 30, 30, 0.7)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 25 },
  modalCard: { width: '100%', backgroundColor: '#FFF', borderRadius: 35, paddingTop: 35, paddingBottom: 35, paddingHorizontal: 20, alignItems: 'center', borderBottomWidth: 10, borderBottomColor: '#E2E8FF', elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 10 },
  titleContainer: { alignItems: 'center', marginBottom: 25, width: '100%' },
  title: { fontSize: 26, fontWeight: '900', color: '#00A3FF', textAlign: 'center', lineHeight: 32 },
  starsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%', height: 60, marginBottom: 35 },
  starWrapper: { justifyContent: 'center', alignItems: 'center', marginHorizontal: 6 },
  buttonsRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  buttonStop: { flex: 1, backgroundColor: '#FFF', borderRadius: 25, paddingVertical: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#E2E8FF', borderBottomWidth: 5, borderBottomColor: '#C8D3F9', marginRight: 8 },
  buttonStopText: { color: '#94A3B8', fontSize: 18, fontWeight: '900', letterSpacing: 0.5 },
  buttonAction: { flex: 1, backgroundColor: '#FFD147', borderRadius: 25, paddingVertical: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFF', borderBottomWidth: 5, borderBottomColor: '#DDAA11', marginLeft: 8 },
  buttonActionText: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 0.5 },
});