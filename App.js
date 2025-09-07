import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import History from './History';
import Calculator from './Calculator';
import { useState } from 'react';
  
const Stack = createNativeStackNavigator();
  
export default function App() {

  const[historia, setHistoria] = useState([])

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Laskin" > 
          {props => (<Calculator {...props} historia={historia} setHistoria={setHistoria}/>)}
          </Stack.Screen>
        <Stack.Screen name="Historia" > 
          {props => <History {...props} historia={historia} />}
          </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}