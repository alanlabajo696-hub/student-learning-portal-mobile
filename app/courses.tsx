import { router } from "expo-router";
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
    getCourses,
    getMyCourses,
    unenrollCourse,
    type Course,
} from "../api";

import { useAuth } from "../context/AuthContext";

export default function CoursesScreen() {
  const { token } = useAuth();

  const [courses, setCourses] = useState<Course[]>([]);
  const [myCourses, setMyCourses] = useState<Course[]>([]);

  const [activeTab, setActiveTab] = useState<
    "available" | "enrolled"
  >("available");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionId, setActionId] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function loadCourses(
    mode: "screen" | "refresh" | "silent" = "screen"
  ) {
    if (!token) return;

    try {
      if (mode === "screen") setLoading(true);
      if (mode === "refresh") setRefreshing(true);

      setError("");

      const [available, enrolled] = await Promise.all([
        getCourses(token),
        getMyCourses(token),
      ]);

      setCourses(available.data);
      setMyCourses(enrolled.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to retrieve courses."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    void loadCourses();
  }, [token]);

  async function handleEnrollment(course: Course) {
    if (!token) return;

    try {
      setActionId(course.id);

      if (course.is_enrolled) {
        await unenrollCourse(token, course.id);

        Alert.alert(
          "Enrollment Removed",
          "You have successfully unenrolled."
        );
      } else {
        await enrollCourse(token, course.id);

        Alert.alert(
          "Enrollment Successful",
          "You have successfully enrolled in this course."
        );
      }

      await loadCourses("silent");
    } catch (err) {
      Alert.alert(
        "Action Failed",
        err instanceof Error
          ? err.message
          : "Unable to update enrollment."
      );
    } finally {
      setActionId(null);
    }
  }

  function openCourseDetails(course: Course) {
    router.push({
      pathname: "/course-details",
      params: { id: String(course.id) },
    });
  }

  const displayedCourses =
    activeTab === "available" ? courses : myCourses;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadCourses("refresh")}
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
            ‹ Back to Dashboard
          </Text>
        </Pressable>

        <Text style={styles.smallLabel}>
          STUDENT LEARNING PORTAL
        </Text>

        <Text style={styles.title}>My Courses</Text>

        <Text style={styles.subtitle}>
          Explore your learning opportunities and manage
          your course enrollment.
        </Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            {myCourses.length}
          </Text>
          <Text style={styles.summaryLabel}>
            Enrolled Courses
          </Text>
        </View>

        <View style={styles.tabs}>
          <Pressable
            style={[
              styles.tab,
              activeTab === "available" && styles.activeTab,
            ]}
            onPress={() => setActiveTab("available")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "available" && styles.activeTabText,
              ]}
            >
              Available
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.tab,
              activeTab === "enrolled" && styles.activeTab,
            ]}
            onPress={() => setActiveTab("enrolled")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "enrolled" && styles.activeTabText,
              ]}
            >
              My Enrollments
            </Text>
          </Pressable>
        </View>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#E5F410" />
            <Text style={styles.loadingText}>
              Loading courses...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              Unable to Load Courses
            </Text>

            <Text style={styles.emptyText}>{error}</Text>

            <Pressable
              style={styles.retryButton}
              onPress={() => loadCourses()}
            >
              <Text style={styles.actionText}>Try Again</Text>
            </Pressable>
          </View>
        ) : displayedCourses.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              No Courses Found
            </Text>

            <Text style={styles.emptyText}>
              {activeTab === "available"
                ? "There are currently no available courses."
                : "You have not enrolled in any courses yet."}
            </Text>
          </View>
        ) : (
          displayedCourses.map((course) => {
            const processing = actionId === course.id;

            const enrolled =
              activeTab === "enrolled" || course.is_enrolled;

            return (
              <View key={course.id} style={styles.courseCard}>
                <View style={styles.courseIcon}>
                  <Text style={styles.courseEmoji}>📚</Text>
                </View>

                <Text style={styles.courseId}>
                  COURSE #{course.id}
                </Text>

                <Text style={styles.courseTitle}>
                  {course.title}
                </Text>

                <Text style={styles.studentCount}>
                  {course.students_count} enrolled students
                </Text>

                <View
                  style={[
                    styles.statusBadge,
                    enrolled
                      ? styles.enrolledBadge
                      : styles.availableBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      enrolled
                        ? styles.enrolledText
                        : styles.availableText,
                    ]}
                  >
                    {enrolled ? "ENROLLED" : "AVAILABLE"}
                  </Text>
                </View>

                <Pressable
                  style={styles.detailsButton}
                  onPress={() => openCourseDetails(course)}
                >
                  <Text style={styles.detailsButtonText}>
                    VIEW COURSE DETAILS →
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.actionButton,
                    enrolled && styles.unenrollButton,
                  ]}
                  onPress={() => handleEnrollment(course)}
                  disabled={processing}
                >
                  {processing ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text style={styles.actionText}>
                      {enrolled ? "Unenroll" : "Enroll Now"}
                    </Text>
                  )}
                </Pressable>
              </View>
            );
          })
        )}

        <Text style={styles.footer}>
          Student Learning Portal • Powered by Laravel API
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
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900",
    marginTop: 8,
  },
  subtitle: {
    color: "#AAB3C5",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 22,
  },
  summaryCard: {
    backgroundColor: "#172033",
    borderColor: "#303B52",
    borderWidth: 1,
    padding: 20,
    borderRadius: 18,
    marginBottom: 22,
  },
  summaryNumber: {
    color: "#E5F410",
    fontSize: 32,
    fontWeight: "900",
  },
  summaryLabel: {
    color: "#AAB3C5",
    fontSize: 13,
    marginTop: 4,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#172033",
    borderRadius: 13,
    padding: 4,
    marginBottom: 22,
  },
  tab: {
    flex: 1,
    padding: 13,
    alignItems: "center",
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: "#E5F410",
  },
  tabText: {
    color: "#AAB3C5",
    fontSize: 13,
    fontWeight: "700",
  },
  activeTabText: {
    color: "#111111",
  },
  center: {
    alignItems: "center",
    padding: 35,
  },
  loadingText: {
    color: "#AAB3C5",
    marginTop: 12,
  },
  courseCard: {
    backgroundColor: "#172033",
    borderColor: "#303B52",
    borderWidth: 1,
    borderRadius: 19,
    padding: 20,
    marginBottom: 15,
  },
  courseIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#28334B",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  courseEmoji: {
    fontSize: 25,
  },
  courseId: {
    color: "#E5F410",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  courseTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    marginTop: 7,
  },
  studentCount: {
    color: "#AAB3C5",
    fontSize: 12,
    marginTop: 8,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 15,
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
  detailsButton: {
    backgroundColor: "#28334B",
    padding: 13,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 17,
    borderWidth: 1,
    borderColor: "#3B4963",
  },
  detailsButtonText: {
    color: "#E5F410",
    fontSize: 11,
    fontWeight: "900",
  },
  actionButton: {
    backgroundColor: "#E5F410",
    padding: 14,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 10,
  },
  unenrollButton: {
    backgroundColor: "#A52B37",
  },
  actionText: {
    color: "#111111",
    fontSize: 13,
    fontWeight: "900",
  },
  emptyCard: {
    backgroundColor: "#172033",
    borderRadius: 16,
    padding: 22,
    alignItems: "center",
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },
  emptyText: {
    color: "#AAB3C5",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
  },
  retryButton: {
    backgroundColor: "#E5F410",
    padding: 13,
    borderRadius: 10,
    marginTop: 17,
  },
  footer: {
    color: "#687386",
    fontSize: 11,
    textAlign: "center",
    marginTop: 30,
  },
});
