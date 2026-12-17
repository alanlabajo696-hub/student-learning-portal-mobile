import { router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await login(email, password);

      router.replace("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to log in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoCircle}>
          <Text style={styles.logo}>🎓</Text>
        </View>

        <Text style={styles.title}>
          Student Learning Portal
        </Text>

        <Text style={styles.subtitle}>
          Learn. Connect. Grow.
        </Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Welcome Back!</Text>

          <Text style={styles.description}>
            Sign in to access your courses and discussions.
          </Text>

          <Text style={styles.label}>Email Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#8992A5"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Password</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#8992A5"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {!!error && (
            <Text style={styles.error}>{error}</Text>
          )}

          <Pressable
            style={({ pressed }) => [
              styles.button,
              { opacity: pressed ? 0.75 : 1 },
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#111827" />
            ) : (
              <Text style={styles.buttonText}>LOGIN</Text>
            )}
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?
            </Text>

            <Pressable onPress={() => router.push("/register")}>
              <Text style={styles.link}> Register</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.bottomText}>
          Powered by Laravel REST API
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
    paddingVertical: 45,
  },
  logoCircle: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: "#E5F410",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  logo: {
    fontSize: 42,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: "#E5F410",
    fontSize: 15,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#172033",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#303B52",
    padding: 23,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
  },
  description: {
    color: "#AAB3C5",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
    marginBottom: 23,
  },
  label: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
    marginBottom: 9,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#0D1423",
    borderWidth: 1,
    borderColor: "#39445A",
    borderRadius: 13,
    color: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#E5F410",
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "900",
  },
  error: {
    color: "#FF7777",
    marginTop: 13,
    fontSize: 13,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 22,
  },
  footerText: {
    color: "#AAB3C5",
    fontSize: 14,
  },
  link: {
    color: "#E5F410",
    fontWeight: "800",
    fontSize: 14,
  },
  bottomText: {
    color: "#747F93",
    textAlign: "center",
    fontSize: 12,
    marginTop: 25,
  },
});
