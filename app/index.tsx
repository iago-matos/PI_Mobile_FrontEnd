import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from 'react-native';

export default function LoginScreen() {
  // 1. Criamos "estados" para guardar o e-mail e a senha
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 2. Função que será chamada quando o botão "Entrar" for pressionado
  const handleLogin = () => {
    // Por agora, vamos apenas mostrar no terminal do VS Code o que foi digitado
    console.log('Tentativa de Login com:');
    console.log('Email:', email);
    console.log('Senha:', password);
    
    // O PRÓXIMO PASSO (futuro) será chamar o seu back-end PHP (RF01) aqui
  };

  return (
    // KeyboardAvoidingView ajuda a não esconder os inputs atrás do teclado
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Text style={styles.title}>Sistema de Tutoria</Text>
      <Text style={styles.subtitle}>Bem-vindo!</Text>

      {/* 3. Campo de E-mail */}
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail} // Atualiza o "estado" email
        keyboardType="email-address" // Mostra o teclado de e-mail
        autoCapitalize="none"
      />

      {/* 4. Campo de Senha */}
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        value={password}
        onChangeText={setPassword} // Atualiza o "estado" password
        secureTextEntry // Esconde a senha (mostra bolinhas)
      />

      {/* 5. Botão de Entrar */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

// 6. Folha de Estilos (a aparência da tela)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#ffffff', // Fundo branco
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
  },
  input: {
    height: 50,
    borderColor: '#ddd', // Borda cinza clara
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#f9f9f9', // Fundo do input levemente cinza
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007bff', // Um azul padrão
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff', // Texto do botão branco
    fontSize: 18,
    fontWeight: 'bold',
  },
});