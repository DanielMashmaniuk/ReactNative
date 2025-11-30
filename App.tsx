/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import LittleLemonHeader from './components/LittleLemonHeader';
import Footer from './components/Footer.js';
import WelcomeScreen from './components/WelcomeScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
          style={{
            flex: 1,
            backgroundColor: '#495E57',
          }}>
          <LittleLemonHeader />
          <WelcomeScreen />
          <Footer/>
        </View>
  );
}

export default App;
