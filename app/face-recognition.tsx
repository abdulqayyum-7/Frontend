import DateTimePicker from "@react-native-community/datetimepicker";
import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Image,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function FaceRecognitionScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [cameraMode, setCameraMode] = useState(false);
  const [showHomeButton, setShowHomeButton] = useState(false);

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeSlot, setTimeSlot] = useState("09:00");

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert("Camera permission required!");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setCameraMode(true);
      setShowHomeButton(false);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setCameraMode(false);
      setShowHomeButton(false);
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) setDate(selectedDate);
  };

  const recognizeFace = async () => {
    if (!image) return alert("Please select or capture an image first!");
    setLoading(true);
    setResult("");
    setShowHomeButton(false);

    const formattedDate = date.toISOString().split("T")[0];

    const formData = new FormData();
    formData.append("file", { uri: image, name: "photo.jpg", type: "image/jpeg" } as any);
    formData.append("date", formattedDate);
    formData.append("time_slot", timeSlot);
try {
  const res = await axios.post(
    "http://192.168.18.45:8000/recognize/",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
console.log("Result",res)
  const name = res.data?.result || "Unknown";
  setResult(`✅ Recognized: ${name}`); // <- corrected line, removed stray ');'
  setShowHomeButton(true);
} catch (error) {
  console.log("❌ Recognition failed:", error);
  setResult("❌ Recognition failed! Please try again.");
  setShowHomeButton(true);
} finally {
  setLoading(false);
  setCameraMode(false);
}

  };

  const reset = () => {
    setImage(null);
    setResult("");
    setCameraMode(false);
    setLoading(false);
    setShowHomeButton(false);
  };

  return (
    <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.gradientContainer}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📚 Online Attendance System</Text>
        <Text style={styles.headerSubtitle}>Face Recognition Portal</Text>
      </View>

      <View style={styles.content}>
        {/* Date & Time Picker */}
        <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDatePicker(true)}>
          <Text style={styles.optionText}>📅 Date: {date.toDateString()}</Text>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker value={date} mode="date" display="default" onChange={onChangeDate} />
        )}

        <TouchableOpacity
          style={styles.timeBtn}
          onPress={() => {
            const slots = ["09:00", "11:00", "14:00"];
            const nextIndex = (slots.indexOf(timeSlot) + 1) % slots.length;
            setTimeSlot(slots[nextIndex]);
          }}
        >
          <Text style={styles.optionText}>⏰ Time Slot: {timeSlot}</Text>
        </TouchableOpacity>

        {/* Default Buttons */}
        {!image && !loading && (
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.optionButton} onPress={openCamera}>
              <Text style={styles.optionText}>📸 Open Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton} onPress={pickImage}>
              <Text style={styles.optionText}>🖼 Gallery</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Image Preview */}
        {image && (
          <View style={{ alignItems: "center" }}>
            <Image source={{ uri: image }} style={styles.image} />
            {cameraMode && !showHomeButton && (
              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.retakeBtn} onPress={reset}>
                  <Text style={styles.optionText}>🔄 Retake</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.submitBtn} onPress={recognizeFace}>
                  <Text style={styles.optionText}>✅ Submit</Text>
                </TouchableOpacity>
              </View>
            )}
            {!cameraMode && !showHomeButton && (
              <TouchableOpacity style={styles.submitBtn} onPress={recognizeFace} disabled={loading}>
                <Text style={styles.optionText}>🎯 Recognize Face</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {loading && <ActivityIndicator size="large" color="#fff" />}

        {result !== "" && !loading && (
          <>
            <Text style={styles.result}>{result}</Text>
            {showHomeButton && (
              <TouchableOpacity style={styles.homeBtn} onPress={reset}>
                <Text style={styles.optionText}>🏠 Go to Home</Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientContainer: { flex: 1 },
  header: { paddingTop: 60, paddingBottom: 30, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerTitle: { color: "#fff", fontSize: 24, fontWeight: "bold" },
  headerSubtitle: { color: "#e3f2fd", fontSize: 16, marginTop: 5 },
  content: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  buttonRow: { flexDirection: "row", justifyContent: "center", marginVertical: 10, gap: 10 },
  optionButton: { backgroundColor: "#6a11cb", paddingVertical: 12, paddingHorizontal: 18, borderRadius: 12, elevation: 5 },
  optionText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  image: { width: 250, height: 250, marginVertical: 20, borderRadius: 15, borderWidth: 3, borderColor: "#fff" },
  submitBtn: { backgroundColor: "#00c851", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12, marginHorizontal: 10, elevation: 4 },
  retakeBtn: { backgroundColor: "#ff4444", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12, marginHorizontal: 10, elevation: 4 },
  homeBtn: { backgroundColor: "#33b5e5", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12, marginTop: 15, elevation: 4 },
  result: { fontSize: 20, marginTop: 25, color: "#fff", fontWeight: "bold", textShadowColor: "rgba(0,0,0,0.2)", textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3 },
  dateBtn: { backgroundColor: "#ffbb33", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, marginVertical: 5 },
  timeBtn: { backgroundColor: "#33b5e5", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, marginVertical: 5 },
});