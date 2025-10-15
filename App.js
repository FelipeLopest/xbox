import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import TelaInicial from './components/TelaInical/index.js'
import TelaConsoles from './components/TelaConsoles/index.js'
import TelaJogos from './components/TelaJogos/index.js'
import TelaNuvem from './component/TelaNuvem/index.js'


const Stack = createStackNavigator();
export default function App () {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="TelaInicial" component={TelaInicial} />
        <Stack.Screen name="Consoles" component={TelaConsoles} />
        <Stack.Screen name="Jogos" component={TelaJogos} />
        <Stack.Screen name="Nuvem" component={TelaNuvem} />
      
      </Stack.Navigator>
    </NavigationContainer>
  );
}