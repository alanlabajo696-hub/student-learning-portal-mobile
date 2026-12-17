import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    Pressable,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";

import {
    enrollCourse,
    getCourse,
    unenrollCourse,
    type Course,
} from "../api";

import { useAuth } from "../context/AuthContext";

export default function CourseDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { token } = useAuth();

  const courseId = Number(id);

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  async function loadCourse(mode: "initial" | "refresh" = "initial") {
    if (!token || !Number.isInteger(courseId) || courseId <= 0) {
      setError("Invalid course information.");
      setLoading(false);
      return;
    }

    try {
      if (mode === "initial") setLoading(true);
      if (mode === "refresh") setRefreshing(true);

      setError("");

      const response = await getCourse(token, courseId);

      setCourse(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to retrieve course details."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    void loadCourse();
  }, [token, courseId]);

  async function handleEnrollment() {
    if (!token || !course) return;

    try {
      setProcessing(true);

      if (course.is_enrolled) {
        await unenrollCourse(token, course.id);

        Alert.alert(
          "Enrollment Removed",
          "You have successfully unenrolled from this course."
        );
      } else {
        await enrollCourse(token, course.id);

        Alert.alert(
          "Enrollment Successful",
          "You have successfully enrolled in this course."
        );
      }

      await loadCourse("refresh");
    } catch (err) {
      Alert.alert(
        "Action Failed",
        err instanceof Error
          ? err.message
          : "Unable to update your enrollment."
      );
    } finally {
      setProcessing(false);
    }
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadCourse("refresh")}
            tintColor="#E5F410"
            colors={["#E5F410"]}
          />
        }
      >
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>
            ‹ Back to Courses
          </Text>
        </Pressable>

        <Text style={styles.smallLabel}>
          STUDENT LEARNING PORTAL
        </Text>

        <Text style={styles.pageTitle}>
          Course Details
        </Text>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator
              size="large"
              color="#E5F410"
            />
            <Text style={styles.loadingText}>
              Retrieving course details...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Unable to Load Course
            </Text>

            <Text style={styles.description}>
              {error}
            </Text>

            <Pressable
              style={styles.button}
              onPress={() => loadCourse()}
            >
              <Text style={styles.buttonText}>
                TRY AGAIN
              </Text>
            </Pressable>
          </View>
        ) : course ? (
          <>
            <View style={styles.heroCard}>
              <Text style={styles.icon}>📚</Text>

              <Text style={styles.courseNumber}>
                COURSE #{course.id}
              </Text>

              <Text style={styles.courseTitle}>
                {course.title}
              </Text>

              <View
                style={[
                  styles.statusBadge,
                  course.is_enrolled
                    ? styles.enrolledBadge
                    : styles.availableBadge,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    course.is_enrolled
                      ? styles.enrolledText
                      : styles.availableText,
                  ]}
                >
                  {course.is_enrolled
                    ? "YOU ARE ENROLLED"
                    : "AVAILABLE FOR ENROLLMENT"}
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>
              Course Information
            </Text>

            <View style={styles.card}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>
                  Course ID
                </Text>

                <Text style={styles.infoValue}>
                  {course.id}
                </Text>
              </View>

              <View style={styles.separator} />

              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>
                  Course Name
                </Text>

                <Text style={styles.infoValue}>
                  {course.title}
                </Text>
              </View>

              <View style={styles.separator} />

              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>
                  Enrolled Students
                </Text>

                <Text style={styles.infoValue}>
                  {course.students_count}
                </Text>
              </View>

              <View style={styles.separator} />

              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>
                  Your Enrollment
                </Text>

                <Text style={styles.infoValue}>
                  {course.is_enrolled ? "Enrolled" : "Not enrolled"}
                </Text>
              </View>
            </View>

            <Pressable
              style={[
                styles.button,
                course.is_enrolled && styles.unenrollButton,
                processing && styles.disabledButton,
              ]}
              onPress={handleEnrollment}
              disabled={processing}
            >
              {processing ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>
                  {course.is_enrolled
                    ? "UNENROLL FROM COURSE"
                    : "ENROLL IN THIS COURSE"}
                </Text>
              )}
            </Pressable>

            <View style={styles.connectionCard}>
              <Text style={styles.connectionTitle}>
                Laravel API Connection
              </Text>

              <Text style={styles.connectionText}>
                These course details are retrieved from your
                existing Laravel backend and MySQL database.
              </Text>

              <Text style={styles.connected}>
                ● LIVE DATABASE DATA
              </Text>
            </View>
          </>
        ) : null}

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
    paddingTop: 45,
    paddingBottom: 45,
  },
  backButton: {
    marginBottom: 28,
  },
  backText: {
    color: "#E5F410",
    fontSize: 14,
    fontWeight: "700",
  },
  smallLabel: {
    color: "#E5F410",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  pageTitle: {
    color: "#FFFFFF",
    fontSize: 29,
    fontWeight: "900",
    marginTop: 8,
    marginBottom: 25,
  },
  center: {
    alignItems: "center",
    padding: 35,
  },
  loadingText: {
    color: "#AAB3C5",
    marginTop: 12,
  },
  heroCard: {
    backgroundColor: "#172033",
    borderWidth: 1,
    borderColor: "#303B52",
    borderRadius: 20,
    padding: 23,
    alignItems: "center",
    marginBottom: 25,
  },
  icon: {
    fontSize: 55,
    marginBottom: 15,
  },
  courseNumber: {
    color: "#E5F410",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1,
  },
  courseTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 10,
  },
  statusBadge: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },
  enrolledBadge: {
    backgroundColor: "#123B2A",
  },
  availableBadge: {
    backgroundColor: "#34351B",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "900",
  },
  enrolledText: {
    color: "#69E6A1",
  },
  availableText: {
    color: "#E5F410",
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#172033",
    borderWidth: 1,
    borderColor: "#303B52",
    borderRadius: 17,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  infoItem: {
    paddingVertical: 12,
  },
  infoLabel: {
    color: "#AAB3C5",
    fontSize: 12,
  },
  infoValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 6,
  },
  separator: {
    height: 1,
    backgroundColor: "#303B52",
  },
  description: {
    color: "#AAB3C5",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#E5F410",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: {
    color: "#111111",
    fontSize: 12,
    fontWeight: "900",
  },
  unenrollButton: {
    backgroundColor: "#A52B37",
  },
  disabledButton: {
    opacity: 0.6,
  },
  connectionCard: {
    backgroundColor: "#10291F",
    borderColor: "#245B41",
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    marginTop: 22,
  },
  connectionTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  connectionText: {
    color: "#B7D8C4",
    fontSize: 12,
    lineHeight: 20,
    marginTop: 9,
  },
  connected: {
    color: "#69E6A1",
    fontSize: 11,
    fontWeight: "900",
    marginTop: 14,
  },
  footer: {
    color: "#687386",
    fontSize: 10,
    textAlign: "center",
    marginTop: 30,
  },
});
