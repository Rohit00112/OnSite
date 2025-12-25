import { Redirect } from "expo-router";
import { useEffect } from "react";
import Constants from "expo-constants";

const index = () => {
  useEffect(() => {
    const initializeNotifications = async () => {
      // Skip native-notify in Expo Go (uses expo-notifications which is unsupported in SDK 53+)
      const isExpoGo = Constants.appOwnership === 'expo';
      if (isExpoGo) {
        console.log('Skipping native-notify in Expo Go');
        return;
      }

      // Dynamically import native-notify only when not in Expo Go
      const { registerIndieID } = await import('native-notify');
      registerIndieID(2, 12345, 'O50kS3CBDq8CYkr3yCKdB7');
    };

    initializeNotifications();
  }, []);

  return <Redirect href="/(auth)/welcome" />;
};

export default index;
