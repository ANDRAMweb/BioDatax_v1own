import { useEffect, useState } from 'react';
import { Linking, StyleSheet, Text, View, Image, Platform, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import Svg, {
  Defs,
  LinearGradient as SvgGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { 
  useFonts, 
  Poppins_700Bold, 
  Poppins_400Regular
} from '@expo-google-fonts/poppins';
import { router } from 'expo-router';
import { supabase, signOut } from '@/lib/supabase';
import { Session, User } from '@supabase/supabase-js';

export default function Index() {
  const isWeb = Platform.OS === 'web';
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const [fontsLoaded] = useFonts({
    Poppins_700Bold,
    Poppins_400Regular,
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });
  }, []);

  const openPrivacy = () => {
    Linking.openURL('https://docs.google.com/document/d/1MeL1rSUJNhey910BQcYl0kOXgI9AYM8vOdYyriXEvD4/edit?usp=sharing');
  };

  const openTerms = () => {
    Linking.openURL('https://docs.google.com/document/d/1MeL1rSUJNhey910BQcYl0kOXgI9AYM8vOdYyriXEvD4/edit?usp=sharing');
  };

  const handleLogout = async () => {
    await signOut();
  };

  if (!fontsLoaded) return null;

  if (session) {
    return (
      <View style={styles.container}>
        <View style={styles.mainContent}>
          <Image
            source={require('../../assets/images/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          {isWeb ? (
            <Svg width="340" height="70" viewBox="0 0 340 70">
              <Defs>
                <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor="#133254" />
                  <Stop offset="100%" stopColor="#07cdd7" />
                </SvgGradient>
              </Defs>
              <SvgText
                fill="url(#grad)"
                fontSize="52"
                fontFamily="Poppins_700Bold"
                x="50%"
                y="75%"
                textAnchor="middle"
              >
                BioDatax
              </SvgText>
            </Svg>
          ) : (
            <MaskedView maskElement={<Text style={styles.titleText}>BioDatax</Text>}>
              <LinearGradient
                colors={['#173d66', '#0cddec']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              >
                <Text style={[styles.titleText, { opacity: 0 }]}>BioDatax</Text>
              </LinearGradient>
            </MaskedView>
          )}

          <Text style={styles.welcomeMessage}>
            Hola, {user?.email}
          </Text>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>CERRAR SESIÓN</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerLinks}>
            <TouchableOpacity onPress={openPrivacy}>
              <Text style={styles.footerLinkText}>
                Aviso de Privacidad
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={openTerms}>
              <Text style={styles.footerLinkText}>
                Términos
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footerPowered}>
            Powered by BioDatax
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.mainContent}>
        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {isWeb ? (
          <Svg width="340" height="70" viewBox="0 0 340 70">
            <Defs>
              <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#133254" />
                <Stop offset="100%" stopColor="#07cdd7" />
              </SvgGradient>
            </Defs>
            <SvgText
              fill="url(#grad)"
              fontSize="52"
              fontFamily="Poppins_700Bold"
              x="50%"
              y="75%"
              textAnchor="middle"
            >
              BioDatax
            </SvgText>
          </Svg>
        ) : (
          <MaskedView maskElement={<Text style={styles.titleText}>BioDatax</Text>}>
            <LinearGradient
              colors={['#173d66', '#0cddec']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
            >
              <Text style={[styles.titleText, { opacity: 0 }]}>BioDatax</Text>
            </LinearGradient>
          </MaskedView>
        )}

        <Text style={styles.slogan}>
          IMPACTO Y PROTECCIÓN DE DATOS ECOLÓGICOS.
        </Text>

        <Text style={styles.description}>
          Accede a la red global de reportes y análisis{'\n'}
          avanzados para la conservación.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/Regitrar")}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>COMENZAR AHORA</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/login")}
          activeOpacity={0.85}
        >
          <Text style={styles.loginButtonText}>INICIAR SESIÓN</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerLinks}>

          <TouchableOpacity onPress={openPrivacy}>
            <Text style={styles.footerLinkText}>
              Aviso de Privacidad
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={openTerms}>
            <Text style={styles.footerLinkText}>
              Términos
            </Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.footerPowered}>
          Powered by BioDatax
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFCFD',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 5,
  },
  titleText: {
    fontSize: 52,
    fontFamily: 'Poppins_700Bold',
    letterSpacing: -1,
  },
  slogan: {
    marginTop: 10,
    fontSize: 14,
    color: '#2D3748',
    textAlign: 'center',
    fontFamily: 'Poppins_700Bold',
    letterSpacing: 0.5,
  },
  description: {
    marginTop: 12,
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    fontFamily: 'Poppins_400Regular',
    lineHeight: 22,
    marginBottom: 35,
  },
  button: {
    backgroundColor: '#26C6DA',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#26C6DA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
    marginBottom: 15,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
    letterSpacing: 0.5,
  },
  loginButton: {
    borderWidth: 2,
    borderColor: '#26C6DA',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  loginButtonText: {
    color: '#26C6DA',
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
    letterSpacing: 0.5,
  },
  welcomeMessage: {
    marginTop: 20,
    marginBottom: 30,
    fontSize: 16,
    color: '#718096',
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#26C6DA',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#26C6DA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  footer: {
    paddingBottom: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerLinks: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 8,
  },
  footerLinkText: {
    fontSize: 12,
    color: '#4A5568',
    fontFamily: 'Poppins_400Regular',
    textDecorationLine: 'underline',
  },
  footerPowered: {
    fontSize: 10,
    color: '#A0AEC0',
    fontFamily: 'Poppins_400Regular',
  },
});