import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="face-recognition" options={{ title: "Face Recognition" }} />
      <Stack.Screen name="attendance-view" options={{ title: "Attendance View" }} />
    </Stack>
  );
}
