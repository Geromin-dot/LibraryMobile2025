import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SubmissionScreen from './screens/SubmissionScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BookForm">
        <Stack.Screen
          name="BookForm"
          component={SubmissionScreen}
          options={{ title: 'Book Submission' }}
        />
        <Stack.Screen
          name="Confirmation"
          component={ConfirmationScreen}
          options={{ title: 'Submission Successful' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}