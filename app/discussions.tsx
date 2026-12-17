import { router } from "expo-router";
import { useEffect, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    Pressable,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import {
    createDiscussion,
    getDiscussions,
    updateDiscussion,
    type Discussion,
} from "../api";

import { useAuth } from "../context/AuthContext";

export default function DiscussionsScreen() {
  const { token, user } = useAuth();

  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [formVisible, setFormVisible] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadDiscussions(mode: "initial" | "refresh" = "initial") {
    if (!token) return;

    try {
      if (mode === "initial") setLoading(true);
      if (mode === "refresh") setRefreshing(true);

      setError("");

      const response = await getDiscussions(token);

      setDiscussions(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to retrieve discussions."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    void loadDiscussions();
  }, [token]);

  function openCreateForm() {
    setEditingId(null);
    setTitle("");
    setBody("");
    setFormVisible(true);
  }

  function openEditForm(item: Discussion) {
    setEditingId(item.id);
    setTitle(item.title);
    setBody(item.body);
    setFormVisible(true);
  }

  function closeForm() {
    setFormVisible(false);
    setEditingId(null);
    setTitle("");
    setBody("");
  }

  async function handleSave() {
    if (!token) return;

    if (!title.trim() || !body.trim()) {
      Alert.alert(
        "Incomplete Information",
        "Please enter both a title and discussion content."
      );
      return;
    }

    try {
      setSaving(true);

      if (editingId === null) {
        const response = await createDiscussion(
          token,
          title.trim(),
          body.trim()
        );

        setDiscussions((previous) => [
          response.data,
          ...previous,
        ]);

        Alert.alert(
          "Discussion Created",
          "Your discussion was successfully saved to Laravel."
        );
      } else {
        const response = await updateDiscussion(
          token,
          editingId,
          title.trim(),
          body.trim()
        );

        setDiscussions((previous) =>
          previous.map((item) =>
            item.id === editingId ? response.data : item
          )
        );

        Alert.alert(
          "Discussion Updated",
          "Your changes were successfully saved."
        );
      }

      closeForm();
    } catch (err) {
      Alert.alert(
        "Unable to Save",
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadDiscussions("refresh")}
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

        <Text style={styles.title}>
          Discussion Board
        </Text>

        <Text style={styles.subtitle}>
          Share your thoughts, ask questions, and learn
          from your fellow students.
        </Text>

        <Pressable
          style={styles.createButton}
          onPress={openCreateForm}
        >
          <Text style={styles.createButtonText}>
            + CREATE DISCUSSION
          </Text>
        </Pressable>

        {formVisible && (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>
              {editingId === null
                ? "Create New Discussion"
                : "Edit Discussion"}
            </Text>

            <Text style={styles.inputLabel}>
              Discussion Title
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter discussion title"
              placeholderTextColor="#778196"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.inputLabel}>
              Discussion Content
            </Text>

            <TextInput
              style={[styles.input, styles.bodyInput]}
              placeholder="Write your thoughts here..."
              placeholderTextColor="#778196"
              multiline
              textAlignVertical="top"
              value={body}
              onChangeText={setBody}
            />

            <Pressable
              style={styles.saveButton}
              onPress={handleSave}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#111111" />
              ) : (
                <Text style={styles.saveButtonText}>
                  {editingId === null
                    ? "PUBLISH DISCUSSION"
                    : "SAVE CHANGES"}
                </Text>
              )}
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={closeForm}
              disabled={saving}
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.sectionTitle}>
          Recent Discussions
        </Text>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator
              size="large"
              color="#E5F410"
            />
            <Text style={styles.loadingText}>
              Loading discussions...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              Unable to Load Discussions
            </Text>

            <Text style={styles.emptyText}>
              {error}
            </Text>

            <Pressable
              style={styles.retryButton}
              onPress={() => loadDiscussions()}
            >
              <Text style={styles.retryText}>
                Try Again
              </Text>
            </Pressable>
          </View>
        ) : discussions.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              No Discussions Yet
            </Text>

            <Text style={styles.emptyText}>
              Be the first student to start a discussion.
            </Text>
          </View>
        ) : (
          discussions.map((item) => {
            const isOwner = item.user?.id === user?.id;

            return (
              <View
                key={item.id}
                style={styles.discussionCard}
              >
                <Text style={styles.author}>
                  {item.user?.name || "Student"}
                </Text>

                <Text style={styles.discussionTitle}>
                  {item.title}
                </Text>

                <Text style={styles.discussionBody}>
                  {item.body}
                </Text>

                <View style={styles.metaRow}>
                  <Text style={styles.commentCount}>
                    💬 {item.comments_count} Comments
                  </Text>

                  <Text style={styles.date}>
                    {new Date(
                      item.created_at
                    ).toLocaleDateString()}
                  </Text>
                </View>

                {isOwner && (
                  <Pressable
                    style={styles.editButton}
                    onPress={() => openEditForm(item)}
                  >
                    <Text style={styles.editButtonText}>
                      ✎ EDIT DISCUSSION
                    </Text>
                  </Pressable>
                )}
              </View>
            );
          })
        )}

        <Text style={styles.footer}>
          Student Learning Portal • Laravel REST API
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
    fontWeight: "700",
    fontSize: 14,
  },
  smallLabel: {
    color: "#E5F410",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 29,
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
  createButton: {
    backgroundColor: "#E5F410",
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
    marginBottom: 27,
  },
  createButtonText: {
    color: "#111111",
    fontWeight: "900",
    fontSize: 13,
  },
  formCard: {
    backgroundColor: "#172033",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#303B52",
    padding: 18,
    marginBottom: 28,
  },
  formTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 20,
  },
  inputLabel: {
    color: "#E5F410",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#0A0A0A",
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#303B52",
    borderRadius: 11,
    padding: 14,
    marginBottom: 17,
    fontSize: 14,
  },
  bodyInput: {
    minHeight: 125,
  },
  saveButton: {
    backgroundColor: "#E5F410",
    padding: 15,
    borderRadius: 11,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#111111",
    fontSize: 12,
    fontWeight: "900",
  },
  cancelButton: {
    padding: 13,
    alignItems: "center",
    marginTop: 5,
  },
  cancelText: {
    color: "#AAB3C5",
    fontWeight: "700",
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    marginBottom: 17,
  },
  center: {
    padding: 35,
    alignItems: "center",
  },
  loadingText: {
    color: "#AAB3C5",
    marginTop: 12,
  },
  discussionCard: {
    backgroundColor: "#172033",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#303B52",
    padding: 19,
    marginBottom: 15,
  },
  author: {
    color: "#E5F410",
    fontSize: 12,
    fontWeight: "800",
  },
  discussionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 12,
  },
  discussionBody: {
    color: "#AAB3C5",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 17,
    flexWrap: "wrap",
  },
  commentCount: {
    color: "#AAB3C5",
    fontSize: 11,
  },
  date: {
    color: "#778196",
    fontSize: 11,
  },
  editButton: {
    backgroundColor: "#28334B",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },
  editButtonText: {
    color: "#E5F410",
    fontSize: 11,
    fontWeight: "900",
  },
  emptyCard: {
    backgroundColor: "#172033",
    padding: 22,
    borderRadius: 16,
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
  retryText: {
    color: "#111111",
    fontWeight: "900",
  },
  footer: {
    color: "#687386",
    textAlign: "center",
    fontSize: 11,
    marginTop: 25,
  },
});
