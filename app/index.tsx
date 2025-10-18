import { Link } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Welcome 👋</Text>

      <Link href="/face-recognition" asChild>
        <Button title="Go to Face Recognition" />
      </Link>

      <Link href="/attendance-view" asChild>
        <Button title="View Attendance" />
      </Link>
    </View>
  );
}
