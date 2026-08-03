import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, 
  StyleSheet, Image, KeyboardAvoidingView, Platform, Alert 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button3D } from '@/components/ui/Button3D';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { signIn, signed, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && signed) {
      const timer = setTimeout(() => {
        if (profile) {
          router.replace('/dashboard' as any);
        } else {
          router.replace('/profile-setup' as any);
        }
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [signed, profile, loading]);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await signIn(email.trim(), password);
    } catch (error: any) {
      Alert.alert('Erro no Login', 'E-mail ou senha inválidos.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LinearGradient colors={['#47C1FF', '#0094FF', '#006599']} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.innerContainer}>
        <View style={styles.logoPlaceholder}>
          <Image source={require('../../assets/logoVertical.png')} style={styles.logo} resizeMode='contain' />
        </View>
        <Text style={styles.headerTitle}>Fazer login</Text>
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
            {showPassword ? <EyeOff color={Colors.white} size={20} /> : <Eye color={Colors.white} size={20} />}
          </TouchableOpacity>
        </View>
        <Button3D title="FAZER LOGIN" onPress={handleLogin} isLoading={isSubmitting} />
        <View style={styles.footer}>
          <Text style={styles.footerText}>Ainda não possui uma conta? </Text>
          <TouchableOpacity onPress={() => router.push('/register' as any)}>
            <Text style={styles.createAccountText}>Criar Conta</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  innerContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  logoPlaceholder: { width: 200, height: 150, marginBottom: 20, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 150, height: 150 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.white, marginBottom: 30 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: Colors.white, marginBottom: 25, width: '100%', paddingBottom: 5 },
  inputIcon: { marginRight: 10 },
  input: { color: Colors.white, fontSize: 18, width: '80%' },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 40 },
  forgotPasswordText: { color: Colors.white, fontSize: 12 },
  footer: { flexDirection: 'row', marginTop: 30 },
  footerText: { color: Colors.white, fontSize: 14 },
  createAccountText: { color: Colors.white, fontWeight: 'bold', fontSize: 14, textDecorationLine: 'underline' }
});