import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';

export default function DrawerContent({ navigation }) {
  const { user, logout } = useAuth();

  const navigateToScreen = (screenName, params = {}) => {
    navigation.closeDrawer();
    navigation.jumpTo(screenName, params);
  };

  const handleLogout = async () => {
    navigation.closeDrawer();
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View className="flex-1 pt-20 px-4 bg-white">
      {/* User Info */}
      <View className="items-center mb-6 pb-4 border-b border-gray-200">
        <View className="bg-purple-100 rounded-full w-20 h-20 items-center justify-center border-2 border-purple-600">
          <Feather name="user" size={40} color="#9333ea" />
        </View>
        <Text className="text-lg font-bold mt-2 text-black">
          {user?.name || 'Guest'}
        </Text>
        <Text className="text-gray-500">{user?.email || ''}</Text>
      </View>

      {/* Home */}
      <TouchableOpacity
        onPress={() => navigateToScreen('HomeTabs', { screen: 'Home' })}
        className="flex-row items-center py-4"
      >
        <Feather name="home" size={24} color="black" />
        <Text className="ml-4 text-lg text-black">Home</Text>
      </TouchableOpacity>

      {/* Shop */}
      <TouchableOpacity
        onPress={() => navigateToScreen('HomeTabs', { screen: 'Shop' })}
        className="flex-row items-center py-4"
      >
        <Feather name="shopping-bag" size={24} color="black" />
        <Text className="ml-4 text-lg text-black">Shop</Text>
      </TouchableOpacity>

      {/* Orders */}
      <TouchableOpacity
        onPress={() => navigateToScreen('Orders')}
        className="flex-row items-center py-4"
      >
        <Feather name="package" size={24} color="black" />
        <Text className="ml-4 text-lg text-black">My Orders</Text>
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity
        onPress={() => navigateToScreen('Profile')}
        className="flex-row items-center py-4"
      >
        <Feather name="user" size={24} color="black" />
        <Text className="ml-4 text-lg text-black">My Profile</Text>
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity
        onPress={handleLogout}
        className="flex-row items-center py-4 mt-auto border-t border-gray-200"
      >
        <Feather name="log-out" size={24} color="#ef4444" />
        <Text className="ml-4 text-lg text-red-500">Logout</Text>
      </TouchableOpacity>
    </View>
  );
}