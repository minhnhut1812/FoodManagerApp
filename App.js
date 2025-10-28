import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainScreen from './components/MainCreens';
import { Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <SafeAreaProvider>
    <Text style = {styles.title} >
         Food Manager App 
    </Text>
    <MainScreen />
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  title:{
    fontSize: 30,
    fontWeight: 'bold'
  }
}
)