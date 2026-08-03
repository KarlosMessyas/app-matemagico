import React from 'react';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    ios: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={Platform.OS === 'ios' ? insets : undefined}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
      showsVerticalScrollIndicator={false}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="subtitle">Explore</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Este aplicativo de exemplo inclui códigos iniciais{'\n'}para te ajudar a expandir o projeto.
          </ThemedText>

          <ExternalLink href="https://docs.expo.dev" asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <ThemedView type="backgroundElement" style={styles.linkButton}>
                <ThemedText type="link">Documentação do Expo</ThemedText>
                <SymbolView
                  tintColor={theme.text}
                  name={{ ios: 'arrow.up.right.square', android: 'link', web: 'link' }}
                  size={12}
                />
              </ThemedView>
            </Pressable>
          </ExternalLink>
        </ThemedView>

        <ThemedView style={styles.sectionsWrapper}>
          <Collapsible title="Roteamento baseado em arquivos">
            <ThemedText type="small">
              Este app possui telas estruturadas em diretórios: <ThemedText type="code">src/app/index.tsx</ThemedText> e{' '}
              <ThemedText type="code">src/app/explore.tsx</ThemedText>
            </ThemedText>
            <ThemedText type="small">
              O arquivo de layout principal em <ThemedText type="code">src/app/_layout.tsx</ThemedText> configura 
              o navegador de abas (tabs).
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/router/introduction">
              <ThemedText type="linkPrimary">Saiba mais</ThemedText>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Suporte Android, iOS e Web">
            <ThemedView type="backgroundElement" style={styles.collapsibleContent}>
              <ThemedText type="small">
                Você pode rodar este projeto nativamente no Android, iOS e navegadores web. Para abrir no navegador,
                basta pressionar <ThemedText type="smallBold">w</ThemedText> no terminal onde o projeto está sendo executado.
              </ThemedText>
              <Image
                source={require('@/assets/images/tutorial-web.png')}
                style={styles.imageTutorial}
                contentFit="contain"
              />
            </ThemedView>
          </Collapsible>

          <Collapsible title="Imagens Estáticas">
            <ThemedText type="small">
              Para imagens locais, você pode utilizar os sufixos <ThemedText type="code">@2x</ThemedText> e{' '}
              <ThemedText type="code">@3x</ThemedText> para fornecer arquivos otimizados com resoluções adequadas para diferentes densidades de telas.
            </ThemedText>
            <Image 
              source={require('@/assets/images/react-logo.png')} 
              style={styles.imageReact}
              contentFit="contain"
            />
            <ExternalLink href="https://reactnative.dev/docs/images">
              <ThemedText type="linkPrimary">Saiba mais</ThemedText>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Componentes Light e Dark Mode">
            <ThemedText type="small">
              Este template possui suporte nativo a temas claros e escuros. O hook{' '}
              <ThemedText type="code">useColorScheme()</ThemedText> inspeciona o tema atual do sistema operacional 
              do usuário, permitindo o ajuste automático e fluido das cores.
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              <ThemedText type="linkPrimary">Saiba mais</ThemedText>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Animações Integradas">
            <ThemedText type="small">
              O componente <ThemedText type="code">src/components/ui/collapsible.tsx</ThemedText> utiliza a biblioteca 
              potente <ThemedText type="code">react-native-reanimated</ThemedText> para animar de forma suave a abertura e o fechamento dos menus sanfona.
            </ThemedText>
          </Collapsible>
        </ThemedView>
        
        {Platform.OS === 'web' && <WebBadge />}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  linkButton: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: 'center',
    gap: Spacing.one,
    alignItems: 'center',
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  collapsibleContent: {
    alignItems: 'center',
  },
  imageTutorial: {
    width: '100%',
    aspectRatio: 296 / 171,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
  imageReact: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginTop: Spacing.two,
  },
});