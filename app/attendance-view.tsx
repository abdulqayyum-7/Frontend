import axios from "axios";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function AttendanceViewScreen() {
  const [attendanceData, setAttendanceData] = useState<any[]>([]);

  const fetchAttendance = async () => {
    try {
      const res = await axios.get("http://192.168.18.45:8000/view-attendance/");

      setAttendanceData(res.data?.attendance || []);
    } catch (error) {
      console.log("❌ Fetch failed:", error);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📊 Attendance Records</Text>
      <FlatList
        data={attendanceData}
        keyExtractor={(item) => item.Name}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.Name}</Text>
            <Text style={styles.attendance}>{item.Attendance}</Text>
            <Text style={styles.percentage}>{item.Percentage}%</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#ccc" },
  name: { fontSize: 18 },
  attendance: { fontSize: 18 },
  percentage: { fontSize: 18 },
});