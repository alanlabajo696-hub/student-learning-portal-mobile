import { router } from "expo-router";
import { useState } from "react";

import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useAuth } from "../context/AuthContext";

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    try {
      setLoading(true);
      await logout();
      router.replace("/login");
    } catch {
      Alert.alert("Error", "Unable to log out. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.smallLabel}>
              STUDENT LEARNING PORTAL
            </Text>
            <Text style={styles.title}>Dashboard</Text>
          </View>

          <Text style={styles.emoji}>🎓</Text>
        </View>

        {/* WELCOME CARD */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeLabel}>WELCOME BACK!</Text>

          <Text style={styles.name}>
            {user?.name || "Student"}
          </Text>

          <Text style={styles.email}>
            {user?.email || ""}
          </Text>

          <Text style={styles.welcomeDescription}>
            Your learning journey continues here. Explore courses,
            connect with other students, and share your ideas.
          </Text>
        </View>

        {/* LEARNING SPACE */}
        <Text style={styles.sectionTitle}>
          Your Learning Space
        </Text>

        {/* COURSES */}
        <Pressable
          style={({ pressed }) => [
            styles.featureCard,
            pressed && styles.cardPressed,
          ]}
          onPress={() => router.push("/courses")}
        >
          <View style={styles.featureHeader}>
            <View style={styles.iconContainer}>
              <Text style={styles.featureEmoji}>📚</Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </View>

          <Text style={styles.featureTitle}>Courses</Text>

          <Text style={styles.featureDescription}>
            Discover available courses, explore learning opportunities,
            and manage your course enrollment.
          </Text>

          <Text style={styles.actionLabel}>
            EXPLORE COURSES →
          </Text>
        </Pressable>

        {/* DISCUSSIONS */}
        <Pressable
          style={({ pressed }) => [
            styles.featureCard,
            pressed && styles.cardPressed,
          ]}
          onPress={() => router.push("/discussions")}
        >
          <View style={styles.featureHeader}>
            <View style={styles.iconContainer}>
              <Text style={styles.featureEmoji}>💬</Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </View>

          <Text style={styles.featureTitle}>Discussions</Text>

          <Text style={styles.featureDescription}>
            Share ideas, ask questions, create discussions,
            and interact with your fellow students.
          </Text>

          <Text style={styles.actionLabel}>
            OPEN DISCUSSION BOARD →
          </Text>
        </Pressable>

        {/* CONNECTION STATUS */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Connection Status
          </Text>

          <Text style={styles.infoText}>
            Your account is authenticated through the Laravel
            REST API.
          </Text>

          <Text style={styles.status}>
            ● Connected to Laravel
          </Text>
        </View>

        {/* LOGOUT */}
        <Pressable
          style={[
            styles.logoutButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleLogout}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.logoutText}>
              LOG OUT
            </Text>
          )}
        </Pressable>

        <Text style={styles.footer}>
          STUDENT LEARNING PORTAL
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },

  container: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 45,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  smallLabel: {
    color: "#E5F410",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900",
    marginTop: 7,
  },

  emoji: {
    fontSize: 42,
  },

  welcomeCard: {
    backgroundColor: "#4F46E5",
    borderRadius: 23,
    padding: 23,
    marginBottom: 28,
  },

  welcomeLabel: {
    color: "#E0E7FF",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },

  name: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    marginTop: 10,
  },

  email: {
    color: "#E0E7FF",
    fontSize: 14,
    marginTop: 5,
  },

  welcomeDescription: {
    color: "#E0E7FF",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 19,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    marginBottom: 15,
  },

  featureCard: {
    backgroundColor: "#172033",
    borderRadius: 19,
    padding: 20,
    borderWidth: 1,
    borderColor: "#303B52",
    marginBottom: 15,
  },

  cardPressed: {
    opacity: 0.75,
  },

  featureHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  iconContainer: {
    width: 53,
    height: 53,
    borderRadius: 15,
    backgroundColor: "#28334B",
    alignItems: "center",
    justifyContent: "center",
  },

  featureEmoji: {
    fontSize: 29,
  },

  arrow: {
    color: "#E5F410",
    fontSize: 35,
    fontWeight: "300",
  },

  featureTitle: {
    color: "#E5F410",
    fontSize: 19,
    fontWeight: "800",
  },

  featureDescription: {
    color: "#AAB3C5",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },

  actionLabel: {
    color: "#E5F410",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.5,
    marginTop: 17,
  },

  infoCard: {
    backgroundColor: "#10291F",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#245B41",
    padding: 18,
    marginTop: 8,
  },

  infoTitle: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },

  infoText: {
    color: "#B7D8C4",
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },

  status: {
    color: "#69E6A1",
    fontWeight: "800",
    marginTop: 12,
    fontSize: 12,
  },

  logoutButton: {
    backgroundColor: "#B42332",
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 25,
  },

  disabledButton: {
    opacity: 0.6,
  },

  logoutText: {
    color: "#FFFFFF",
    fontWeight: "900",
  },

  footer: {
    color: "#687386",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    textAlign: "center",
    marginTop: 25,
  },
});
