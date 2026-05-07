import { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';

export default function App() {

  const [agua, setAgua] = useState<number>(0);

  const [darkMode, setDarkMode] = useState<boolean>(false);

  const meta = 2000;

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  function resetarAgua(): void {
    setAgua(0);
  }

  const metaAtingida = agua >= meta;

  return (
    <View
      style={[
        styles.container,
        darkMode ? styles.darkContainer : styles.lightContainer
      ]}
    >

      <View
        style={[
          styles.box,
          metaAtingida && styles.metaBox
        ]}
      >

        <Text style={styles.titulo}>
          💧Contador de Água💧
        </Text>

        <Text
          style={[
            styles.valor,
            darkMode ? styles.darkText : styles.LightText
          ]}
        >
          {agua} ml
        </Text>

        <Text
          style={[
            styles.metaTexto,
            darkMode ? styles.darkText : styles.LightText
          ]}
        >
          Meta diária: {meta} ml
        </Text>

        <Text style={styles.status}>
          {metaAtingida ? '✅ Meta atingida!' : '🚰 Continue bebendo água'}
        </Text>

        <TouchableOpacity
          style={[
            styles.button,
            darkMode ? styles.darkButton : styles.lightButton
          ]}
          onPress={adicionarAgua}
        >
          <Text style={styles.buttonText}>
            ➕ Beber Água ➕
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            darkMode ? styles.darkButton : styles.lightButton
          ]}
          onPress={removerAgua}
        >
          <Text style={styles.buttonText}>
            ➖ Remover Água ➖
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            darkMode ? styles.darkButton : styles.lightButton
          ]}
          onPress={() => setDarkMode(!darkMode)}
        >
          <Text style={styles.buttonText}>
            ☀️/🌙 Trocar Tema
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetarAgua}
        >
          <Text style={styles.buttonText}>
            ❌ Resetar ❌
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  box: {
    width: 360,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    gap: 20,
    backgroundColor: '#7fe7ff',
    elevation: 8,
  },

  metaBox: {
    backgroundColor: '#7dff9b',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  valor: {
    fontSize: 35,
    fontWeight: 'bold',
  },

  metaTexto: {
    fontSize: 18,
  },

  status: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  button: {
    width: '100%',
    padding: 12,
    borderRadius: 15,
    alignItems: 'center',
  },

  
  lightButton: {
    backgroundColor: '#1b54ce',
  },

  
  darkButton: {
    backgroundColor: '#7399ff',
  },

  resetButton: {
    width: '100%',
    padding: 12,
    borderRadius: 15,
    alignItems: 'center',
    backgroundColor: '#e24d4d',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  darkContainer: {
    backgroundColor: '#000b39',
  },

  lightContainer: {
    backgroundColor: '#b3c8f7',
  },

  darkText: {
    color: '#6b94eb',
  },

  LightText: {
    color: '#000b39',
  },

});