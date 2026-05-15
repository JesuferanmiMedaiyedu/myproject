import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  const handlePress = () => {
    Alert.alert("Assignment Status", "Element successfully added and app is running!");
  };

  return (
    <View style={styles.container}>
      {/* Element 1: Your Name (Requirement 1) */}
      <Text style={styles.nameText}>
        BUILD BY: [Jesuferanmi Medaiyedu]
      </Text>

      {/* Element 2: A Description */}
      <Text style={styles.subText}>
        GIIT 404 Assignment - Mobile App Development with React Native.
      </Text>

      {/* Element 3: A Button (To show you added more than just text) */}
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Submit Assignment</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5', // Light PINK background
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  nameText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF69B4',
    textAlign: 'center',
    marginBottom: 10,
  },
  subText: {
    fontSize: 16,
    color: '#AD1457',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#FF69B4',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    elevation: 3, // Shadow for Android
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});