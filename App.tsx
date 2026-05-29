import { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { announcementService } from './src/application/services/announcementServiceInstance';
import { UserStorage } from './src/infrastructure/storage/UserStorage';
import { RootNavigator } from './src/presentation/navigation/RootNavigator';

export default function App() {
  useEffect(() => {
    const bootstrapUsers = async () => {
      const users = await UserStorage.getUsers();
      users.forEach((user) => announcementService.registerUser(user));
    };

    bootstrapUsers();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
