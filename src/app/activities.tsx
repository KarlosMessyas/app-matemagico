import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, FlatList, 
  ActivityIndicator, TouchableOpacity, Platform, Alert 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, BookOpen, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

interface ActivityItem {
  id: number;
  type: string;
  level: number;
  content: string;
}

export default function Activities() {
  const { profile } = useAuth();
  const router = useRouter();

  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchActivities = async () => {
    if (!profile) return;
    try {
      const response = await api.get(`/activities/student/${profile.id}`);
      setActivities(response.data.data);
    } catch (error) {
      console.error('Erro ao buscar atividades:', error);
      Alert.alert('Erro', 'Não foi possível carregar as atividades.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [profile]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={profile?.themeColor || Colors.primary} />
        <Text style={styles.loadingText}>Carregando atividades...</Text>
      </View>
    );
  }

  const handlePlayActivity = (activityId: number) => {
    // Navigate to gameplay screen with the activity ID
    router.push({
      pathname: '/play-activity' as any,
      params: { activityId }
    });
  };

  // Color customization based on student theme selection
  const accentColor = profile?.themeColor || Colors.primary;

  return (
    <LinearGradient 
      colors={['#47C1FF', '#0094FF', '#006599']} 
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/dashboard' as any)}>
          <ArrowLeft color={Colors.white} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Atividades de Matemática</Text>
        <View style={{ width: 24 }} /> {/* Spacer */}
      </View>

      <View style={styles.infoBar}>
        <Text style={styles.infoText}>
          Nível Atual: <Text style={styles.bold}>{profile?.level}</Text> | Hiperfoco: <Text style={styles.bold}>{profile?.hyperfocus}</Text>
        </Text>
      </View>

      <FlatList 
        data={activities}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <BookOpen color={Colors.white} size={48} style={{ opacity: 0.8, marginBottom: 15 }} />
            <Text style={styles.emptyText}>Nenhuma atividade encontrada para o Nível {profile?.level} no momento.</Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <TouchableOpacity 
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => handlePlayActivity(item.id)}
          >
            <View style={[styles.numberBadge, { backgroundColor: accentColor }]}>
              <Text style={styles.numberBadgeText}>{index + 1}</Text>
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>{item.type}</Text>
              <Text style={styles.cardSubtitle}>Operação de Nível {item.level}</Text>
            </View>

            <ChevronRight color="#94A3B8" size={24} />
          </TouchableOpacity>
        )}
      />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 15,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  infoBar: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  infoText: {
    color: Colors.white,
    fontSize: 13,
  },
  bold: {
    fontWeight: 'bold',
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
  },
  emptyText: {
    color: Colors.white,
    textAlign: 'center',
    fontSize: 16,
    paddingHorizontal: 30,
    lineHeight: 22,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  numberBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  numberBadgeText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
});
