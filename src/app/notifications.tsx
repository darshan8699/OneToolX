import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/common/themed-text";
import { ThemedView } from "@/common/themed-view";
import { Spacing } from "@/theme";
import { MOCK_NOTIFICATIONS } from "@/modules/home/header/header.util";

export default function NotificationsScreen() {
  const router = useRouter();

  return (
    <ThemedView type="background" style={styles.container}>

      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ThemedText style={styles.backIcon}>←</ThemedText>
          </Pressable>
          <ThemedText type="subtitle" style={styles.title}>
            Notifications
          </ThemedText>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.listContainer}>
          {MOCK_NOTIFICATIONS.map((n) => (
            <ThemedView key={n.id} type="surface" style={styles.notificationCard}>

              <View style={styles.cardHeader}>
                <ThemedText type="smallBold">{n.title}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary" style={styles.timeText}>
                  {n.time}
                </ThemedText>
              </View>
              <ThemedText type="small" themeColor="textSecondary" style={styles.descText}>
                {n.desc}
              </ThemedText>
            </ThemedView>
          ))}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(128,128,128,0.1)",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(128, 128, 128, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 20,
  },
  title: {
    fontSize: 20,
  },
  placeholder: {
    width: 40,
  },
  listContainer: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  notificationCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: "rgba(128,128,128,0.05)",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.half,
  },
  timeText: {
    fontSize: 11,
  },
  descText: {
    lineHeight: 18,
  },
});
