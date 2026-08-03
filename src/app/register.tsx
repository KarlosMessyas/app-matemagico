import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, 
  StyleSheet, KeyboardAvoidingView, Platform, Alert, ScrollView 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button3D } from '@/components/ui/Button3D';
import { User, Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import api from '../services/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  // Função auxiliar para validar o formato do e-mail com Regex
  const validateEmail = (emailText: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailText.toLowerCase());
  };

  const handleRegister = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    // Validações locais de segurança (Front-end)
    if (!trimmedName || !trimmedEmail || !password) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    if (trimmedName.length < 3) {
      Alert.alert('Nome Inválido', 'O nome deve ter pelo menos 3 caracteres.');
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      Alert.alert('E-mail Inválido', 'Por favor, insira um endereço de e-mail válido.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Senha Fraca', 'Sua senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/users', {
        name: trimmedName,
        email: trimmedEmail,
        password: password
      });
      
      Alert.alert('Sucesso', 'Conta cadastrada com sucesso!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      console.log("Erro detalhado do Axios:", error);
      
      let errorMsg = 'Ocorreu um erro ao cadastrar sua conta. Tente novamente mais tarde.';

      // 👇 TRATAMENTO DE ERROS DO AXIOS
      if (error.response) {
        // O servidor respondeu com um status de erro (4xx ou 5xx)
        const status = error.response.status;
        const serverMessage = error.response.data?.message;

        // Geralmente APIs usam 409 (Conflict) ou 400 (Bad Request) para e-mail duplicado
        if (status === 409 || (serverMessage && serverMessage.toLowerCase().includes('already'))) {
          errorMsg = 'Este endereço de e-mail já está cadastrado. Que tal fazer login?';
        } else if (serverMessage) {
          // Se o servidor mandou outra mensagem personalizada em português/inglês, usamos ela
          errorMsg = serverMessage;
        }
      } else if (error.request) {
        // A requisição foi feita, mas não houve resposta do servidor (ex: servidor offline)
        errorMsg = 'Não foi possível conectar ao servidor. Verifique sua conexão com a internet.';
      }

      Alert.alert('Erro no Cadastro', errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LinearGradient 
      colors={['#47C1FF', '#0094FF', '#006599']} 
      style={styles.container}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.innerContainer}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft color={Colors.white} size={24} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Criar Conta</Text>

          <View style={styles.inputContainer}>
            <User color={Colors.white} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Nome"
              placeholderTextColor={Colors.placeholder}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputContainer}>
            <Mail color={Colors.white} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="E-mail"
              placeholderTextColor={Colors.placeholder}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Lock color={Colors.white} size={20} style={styles.inputIcon} />
            <TextInput 
              style={[styles.input, { flex: 1 }]}
              placeholder="Senha"
              placeholderTextColor={Colors.placeholder}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? 
                <EyeOff color={Colors.white} size={20} /> : 
                <Eye color={Colors.white} size={20} />
              }
            </TouchableOpacity>
          </View>

          <Button3D 
            title="CADASTRAR"
            onPress={handleRegister}
            isLoading={isSubmitting} 
          />

          <TouchableOpacity style={styles.footer} onPress={() => router.back()}>
            <Text style={styles.footerText}>Já possui uma conta? </Text>
            <Text style={styles.loginText}>Fazer Login</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  innerContainer: { flex: 1 },
  scrollContent: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30, paddingVertical: 40 },
  backButton: { alignSelf: 'flex-start', marginBottom: 20, marginTop: Platform.OS === 'ios' ? 20 : 10 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.white, marginBottom: 40, marginTop: 10 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: Colors.white, marginBottom: 25, width: '100%', paddingBottom: 5 },
  inputIcon: { marginRight: 10 },
  input: { color: Colors.white, fontSize: 18, width: '80%' },
  footer: { flexDirection: 'row', marginTop: 35 },
  footerText: { color: Colors.white, fontSize: 14 },
  loginText: { color: Colors.white, fontWeight: 'bold', fontSize: 14, textDecorationLine: 'underline' }
});