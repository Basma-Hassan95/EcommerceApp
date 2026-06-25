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
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="bg-white pt-4 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-center flex-1 text-black mr-8">My Orders</Text>
      </View>

      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={(item) => item._id || item.id}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}