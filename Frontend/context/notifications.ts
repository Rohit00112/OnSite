import Constants from 'expo-constants';

export const initializationNotification = async () => {
    console.log("initializationNotification");

    // Check if running in Expo Go - skip notification setup if so (SDK 53+ limitation)
    const isExpoGo = Constants.appOwnership === 'expo';
    if (isExpoGo) {
        console.log('Skipping push notification setup in Expo Go (not supported in SDK 53+)');
        return;
    }

    // Dynamically import expo-notifications only when not in Expo Go
    const Notifications = await import('expo-notifications');

    await Notifications.requestPermissionsAsync().then((status) => {
        if (status.status !== 'granted') {
            console.log('Notification permissions not granted');
        }
    });

    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowAlert: true,
            shouldPlaySound: true,
            shouldSetBadge: false,
            shouldShowBanner: true,
            shouldShowList: true,
        }),
    });
}