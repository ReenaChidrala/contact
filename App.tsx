/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native'; 
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { RootNavigation } from './android/app/src/navigater/root_navigation/root-navigation';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider style={{flex:1,backgroundColor:'#FFF'}}>
      <NavigationContainer >
        <StatusBar barStyle={isDarkMode ?  'light-content':'dark-content' } />
        <RootNavigation/>
      </NavigationContainer>

    </SafeAreaProvider>
  );
}



export default App;


