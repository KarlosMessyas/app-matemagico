import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, StyleSheet, TextInput, ScrollView, 
  ActivityIndicator, TouchableOpacity, Platform, Alert 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, CheckCircle2, AlertCircle, Award, Hourglass } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors } from '../constants/Colors';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

interface ActivityData {
  id: number;
  type: string;
  level: number;
  content: string;
}

interface ParsedContent {
  question: string;
  options?: string[];
  correctAnswer?: string;
}

export default function PlayActivity() {
  const { profile } = useAuth();
  const router = useRouter();
  const { activityId } = useLocalSearchParams();

  const [activity, setActivity] = useState<ActivityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [parsedContent, setParsedContent] = useState<ParsedContent | null>(null);

  // Gameplay states
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState('');
  const [timeSpent, setTimeSpent] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // Feedback states
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [earnedScore, setEarnedScore] = useState(0);

  const timerRef = useRef<any>(null);

  const fetchActivity = async () => {
    try {
      const response = await api.get(`/activities/${activityId}`);
      const actData = response.data.data;
      setActivity(actData);
      
      // Parse content JSON
      try {
        const json = JSON.parse(actData.content);
        const question = json.question || json.pergunta || 'Resolva o problema matemático:';
        const options = json.options || json.opcoes || null;
        const correctAnswer = json.answer || json.correctAnswer || '';
        
        setParsedContent({ question, options, correctAnswer });
      } catch (e) {
        // Fallback if content is not a JSON string
        setParsedContent({
          question: actData.content || 'Resolva o problema matemático:'
        });
      }
    } catch (error) {
      console.error('Erro ao buscar atividade:', error);
      Alert.alert('Erro', 'Não foi possível carregar a atividade.');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivity();
    
    // Start timing
    timerRef.current = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activityId]);

  const handleSubmit = async (answerValue: string) => {
    if (!answerValue.trim()) {
      Alert.alert('Aviso', 'Por favor, responda à atividade.');
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitting(true);

    try {
      const response = await api.post('/progress/answer', {
        studentId: profile?.id,
        activityId: Number(activityId),
        answer: answerValue.trim(),
        timeSpentInSeconds: timeSpent
      });

      const progressResult = response.data.data;
      setIsCorrect(progressResult.correctAnswers === 1);
      setEarnedScore(progressResult.score);
      setShowFeedback(true);
    } catch (error) {
      console.error('Erro ao enviar resposta:', error);
      Alert.alert('Erro', 'Houve um erro ao processar sua resposta.');
      // Restart timer in case of error
      timerRef.current = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !profile || !parsedContent) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Preparando sua atividade...</Text>
      </View>
    );
  }

  // Accessibility adjustments
  const isColorSensitive = profile.colorSensitivity;
  const isLargeFont = profile.fontSize === 'GRANDE';
  const accentColor = profile.themeColor || Colors.primary;

  const bgColors = isColorSensitive 
    ? ['#F0F9FF', '#E0F2FE', '#BAE6FD'] // Soft pastel blues
    : ['#47C1FF', '#0094FF', '#006599']; // Vibrant gradients

  const textThemeColor = isColorSensitive ? '#0369A1' : Colors.white;

  return (
    <LinearGradient colors={bgColors as any} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Top bar */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={[styles.backButton, isColorSensitive && styles.backButtonLight]} 
            onPress={() => router.replace('/activities' as any)}
          >
            <ArrowLeft color={isColorSensitive ? '#0369A1' : Colors.white} size={24} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: textThemeColor }]}>
            {activity?.type}
          </Text>
          <View style={styles.timerContainer}>
            <Hourglass color={isColorSensitive ? '#0369A1' : Colors.white} size={16} />
            <Text style={[styles.timerText, { color: textThemeColor }]}>{timeSpent}s</Text>
          </View>
        </View>

        {!showFeedback ? (
          <View style={styles.gameplayCard}>
            <Text style={[styles.questionText, isLargeFont && styles.largeFont]}>
              {parsedContent.question}
            </Text>

            {parsedContent.options ? (
              // Multiple Choice
              <View style={styles.optionsContainer}>
                {parsedContent.options.map((opt) => (
                  <TouchableOpacity 
                    key={opt}
                    style={[
                      styles.optionButton,
                      selectedOption === opt && { borderColor: accentColor, borderWidth: 3 }
                    ]}
                    onPress={() => setSelectedOption(opt)}
                  >
                    <Text style={[styles.optionText, isLargeFont && styles.largeFontText]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
                
                <TouchableOpacity 
                  style={[styles.submitButton, { backgroundColor: accentColor }]}
                  activeOpacity={0.8}
                  disabled={submitting}
                  onPress={() => selectedOption && handleSubmit(selectedOption)}
                >
                  {submitting ? (
                    <ActivityIndicator color={Colors.white} />
                  ) : (
                    <Text style={styles.submitButtonText}>ENVIAR RESPOSTA</Text>
                  )}
                </TouchableOpacity>
              </View>
            ) : (
              // Direct text input
              <View style={styles.inputContainer}>
                <TextInput 
                  style={[styles.answerInput, isLargeFont && styles.largeFont]}
                  placeholder="Digite o número"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                  value={textAnswer}
                  onChangeText={setTextAnswer}
                />
                
                <TouchableOpacity 
                  style={[styles.submitButton, { backgroundColor: accentColor }]}
                  activeOpacity={0.8}
                  disabled={submitting}
                  onPress={() => handleSubmit(textAnswer)}
                >
                  {submitting ? (
                    <ActivityIndicator color={Colors.white} />
                  ) : (
                    <Text style={styles.submitButtonText}>ENVIAR RESPOSTA</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          // Feedback View
          <View style={styles.feedbackCard}>
            {isCorrect ? (
              <View style={styles.feedbackContent}>
                <CheckCircle2 color="#10B981" size={72} />
                <Text style={styles.feedbackTitle}>Muito Bem!</Text>
                <Text style={styles.feedbackSubtitle}>
                  Você acertou o desafio do {profile.avatar}!
                </Text>
                
                <View style={styles.scoreBox}>
                  <Award color="#FFB800" size={28} />
                  <Text style={styles.scoreText}>+{earnedScore} Estrelas</Text>
                </View>
              </View>
            ) : (
              <View style={styles.feedbackContent}>
                <AlertCircle color="#EF4444" size={72} />
                <Text style={[styles.feedbackTitle, { color: '#EF4444' }]}>Quase lá!</Text>
                <Text style={styles.feedbackSubtitle}>
                  Continue tentando. A prática nos torna mestres da {profile.hyperfocus}!
                </Text>
              </View>
            )}

            <TouchableOpacity 
              style={[styles.actionButton, { backgroundColor: accentColor }]}
              onPress={() => router.replace('/activities' as any)}
            >
              <Text style={styles.actionButtonText}>VOLTAR PARA AS ATIVIDADES</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#0284C7',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    padding: 5,
  },
  backButtonLight: {
    backgroundColor: 'rgba(3, 105, 161, 0.1)',
    borderRadius: 50,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  timerText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  gameplayCard: {
    backgroundColor: Colors.white,
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    minHeight: 300,
    justifyContent: 'center',
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 28,
  },
  largeFont: {
    fontSize: 26,
    lineHeight: 36,
  },
  optionsContainer: {
    width: '100%',
  },
  optionButton: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    borderWidth: 1.5,
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '600',
  },
  largeFontText: {
    fontSize: 20,
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
  },
  answerInput: {
    borderWidth: 2,
    borderColor: '#CBD5E1',
    borderRadius: 15,
    width: '80%',
    textAlign: 'center',
    padding: 15,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    backgroundColor: '#F8FAFC',
    marginBottom: 20,
  },
  submitButton: {
    width: '100%',
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  feedbackCard: {
    backgroundColor: Colors.white,
    borderRadius: 25,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    paddingVertical: 40,
  },
  feedbackContent: {
    alignItems: 'center',
    marginBottom: 30,
  },
  feedbackTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10B981',
    marginTop: 20,
    marginBottom: 10,
  },
  feedbackSubtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  scoreBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderColor: '#FEF3C7',
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: 20,
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D97706',
    marginLeft: 8,
  },
  actionButton: {
    width: '100%',
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
