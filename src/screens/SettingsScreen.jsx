import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function SettingsScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-gray-100">
      <Feather name="settings" size={48} color="#9333ea" />
      <Text className="text-lg mt-4">Settings Screen</Text>
      <Text className="text-gray-500">(Will add options later)</Text>
    </View>
  );
}