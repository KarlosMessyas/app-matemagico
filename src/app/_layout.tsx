import { Stack } from 'expo-router';
import { AuthProvider } from '../contexts/AuthContext';
import { AudioProvider } from '../contexts/AudioContext'; 

export default function RootLayout() {
  return (
    <AuthProvider>
      <AudioProvider> 
        <Stack screenOptions={{ headerShown: false }} />
      </AudioProvider>
    </AuthProvider>
  );
}