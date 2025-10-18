import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import AttendanceViewScreen from './screens/AttendanceViewScreen';
import FaceRecognitionScreen from './screens/FaceRecognitionScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="FaceRecognition">
        <Stack.Screen 
          name="FaceRecognition" 
          component={FaceRecognitionScreen}
          options={{ title: 'Face Recognition' }}
        />
        <Stack.Screen 
          name="AttendanceView" 
          component={AttendanceViewScreen}
          options={{ title: 'Attendance Records' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}