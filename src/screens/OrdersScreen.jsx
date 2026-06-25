
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchOrderHistory } from '../services/api';

export default function OrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const data = await fetchOrderHistory();
        setOrders(Array.isArray(data) ? data : data.orders || []);
      } catch (err) {
        console.log('Orders fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered':  return { badge: 'bg-green-100',  text: 'text-green-600' };
      case 'Processing': return { badge: 'bg-yellow-100', text: 'text-yellow-600' };
      case 'Shipped':    return { badge: 'bg-blue-100',   text: 'text-blue-600' };
      case 'Cancelled':  return { badge: 'bg-red-100',    text: 'text-red-600' };
      default:           return { badge: 'bg-gray-100',   text: 'text-gray-600' };
    }
  };

  // Backend date format karo
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const renderOrder = ({ item }) => {
    const { badge, text } = getStatusStyle(item.status);
    // Backend se items alag structure mein aa sakte hain
    const orderItems = item.items || item.products || [];
    const orderId = item._id || item.id;

    return (
      <View className="bg-white rounded-lg p-4 mb-3 mx-4 shadow-sm">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="font-bold text-gray-800">
            Order #{orderId?.toString().slice(-6).toUpperCase()}
          </Text>
          <Text className="text-gray-500 text-xs">{formatDate(item.createdAt || item.date)}</Text>
        </View>

        {orderItems.map((product, idx) => {
          // Backend product populate hoga ya sirf id hogi
          const productData = product.productId || product;
          return (
            <View key={idx} className="flex-row items-center mb-2">
              {productData.image && (
                <Image source={{ uri: productData.image }} className="w-12 h-12 rounded-lg mr-3" />
              )}
              <View className="flex-1">
                <Text className="font-semibold text-black">{productData.name}</Text>
                <Text className="text-gray-500">Qty: {product.quantity}</Text>
              </View>
              <Text className="text-purple-600 font-bold">${productData.price}</Text>
            </View>
          );
        })}

        <View className="flex-row justify-between items-center mt-2 pt-2 border-t border-gray-100">
          <View className={`px-3 py-1 rounded-full ${badge}`}>
            <Text className={`text-xs font-semibold ${text}`}>{item.status || 'Processing'}</Text>
          </View>
          <Text className="font-bold text-black">Total: ${item.totalAmount || item.total}</Text>
        </View>
      </View>
    );
  };

  // Loading state
  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100">
        <View className="bg-white pt-4 pb-4 px-4 flex-row items-center border-b border-gray-200">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
            <Feather name="arrow-left" size={24} color="black" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-center flex-1 text-black mr-8">My Orders</Text>
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#9333ea" />
          <Text className="text-gray-400 mt-3">Orders is loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Empty state
  if (orders.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100">
        <View className="bg-white pt-4 pb-4 px-4 flex-row items-center border-b border-gray-200">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
            <Feather name="arrow-left" size={24} color="black" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-center flex-1 text-black mr-8">My Orders</Text>
        </View>
        <View className="flex-1 justify-center items-center">
          <Feather name="package" size={64} color="#d1d5db" />
          <Text className="text-gray-500 text-lg mt-4">No Orders</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('HomeTabs')}
            className="mt-4 bg-purple-600 px-6 py-3 rounded-full"
          >
            <Text className="text-white font-bold">Shopping Start Karein</Text>
          </TouchableOpacity>
        </View>
=======
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrdersScreen({ navigation }) {
  const { isDarkMode } = useTheme();

  const orders = [
    {
      id: 'ORD001',
      date: '2024-04-10',
      total: 999,
      status: 'Delivered',
      items: [{ name: 'iPhone 15 Pro', quantity: 1, price: 999, image: 'https://picsum.photos/id/0/200/300' }],
    },
    {
      id: 'ORD002',
      date: '2024-04-05',
      total: 499,
      status: 'Processing',
      items: [{ name: 'Apple Watch', quantity: 1, price: 499, image: 'https://picsum.photos/id/2/200/300' }],
    },
    {
      id: 'ORD003',
      date: '2024-03-28',
      total: 1798,
      status: 'Delivered',
      items: [{ name: 'iPhone 15 Pro', quantity: 1, price: 999 }, { name: 'Apple Watch', quantity: 1, price: 799 }],
      image: 'https://picsum.photos/id/0/200/300',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900';
      case 'Processing': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900';
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700';
    }
  };

  const renderOrder = ({ item }) => (
    <View className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-3 mx-4 shadow-sm">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="font-bold text-gray-800 dark:text-white">Order #{item.id}</Text>
        <Text className="text-gray-500 dark:text-gray-400 text-xs">{item.date}</Text>
      </View>
      {item.items.map((product, idx) => (
        <View key={idx} className="flex-row items-center mb-2">
          {product.image && <Image source={{ uri: product.image }} className="w-12 h-12 rounded-lg mr-3" />}
          <View className="flex-1">
            <Text className="font-semibold text-black dark:text-white">{product.name}</Text>
            <Text className="text-gray-500 dark:text-gray-400">Qty: {product.quantity}</Text>
          </View>
          <Text className="text-purple-600 font-bold">${product.price}</Text>
        </View>
      ))}
      <View className="flex-row justify-between items-center mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
        <View className={`px-3 py-1 rounded-full ${getStatusColor(item.status)}`}>
          <Text className={`text-xs font-semibold ${getStatusColor(item.status).split(' ')[0]}`}>
            {item.status}
          </Text>
        </View>
        <Text className="font-bold text-black dark:text-white">Total: ${item.total}</Text>
      </View>
    </View>
  );

  if (orders.length === 0) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-100 dark:bg-gray-900">
        <Feather name="package" size={64} color={isDarkMode ? "#9ca3af" : "gray"} />
        <Text className="text-gray-500 dark:text-gray-400 text-lg mt-4">No orders yet</Text>
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
      </SafeAreaView>
    );
  }

  return (
<<<<<<< HEAD
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="bg-white pt-4 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-center flex-1 text-black mr-8">My Orders</Text>
=======
    <SafeAreaView className="flex-1 bg-gray-100 dark:bg-gray-900">
      {/* Header with back button and title */}
      <View className="bg-white dark:bg-gray-800 pt-4 pb-4 px-4 flex-row items-center border-b border-gray-200 dark:border-gray-700">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color={isDarkMode ? "white" : "black"} />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-center flex-1 text-black dark:text-white mr-8">My Orders</Text>
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
      </View>

      <FlatList
        data={orders}
        renderItem={renderOrder}
<<<<<<< HEAD
        keyExtractor={(item) => item._id || item.id}
=======
        keyExtractor={(item) => item.id}
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}