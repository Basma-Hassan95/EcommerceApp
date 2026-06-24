import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrdersScreen({ navigation }) {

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
      items: [
        { name: 'iPhone 15 Pro', quantity: 1, price: 999, image: 'https://picsum.photos/id/0/200/300' },
        { name: 'Apple Watch', quantity: 1, price: 799, image: 'https://picsum.photos/id/2/200/300' },
      ],
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered':   return { badge: 'bg-green-100',  text: 'text-green-600' };
      case 'Processing':  return { badge: 'bg-yellow-100', text: 'text-yellow-600' };
      default:            return { badge: 'bg-gray-100',   text: 'text-gray-600' };
    }
  };

  const renderOrder = ({ item }) => {
    const { badge, text } = getStatusStyle(item.status);
    return (
      <View className="bg-white rounded-lg p-4 mb-3 mx-4 shadow-sm">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="font-bold text-gray-800">Order #{item.id}</Text>
          <Text className="text-gray-500 text-xs">{item.date}</Text>
        </View>

        {item.items.map((product, idx) => (
          <View key={idx} className="flex-row items-center mb-2">
            {product.image && (
              <Image source={{ uri: product.image }} className="w-12 h-12 rounded-lg mr-3" />
            )}
            <View className="flex-1">
              <Text className="font-semibold text-black">{product.name}</Text>
              <Text className="text-gray-500">Qty: {product.quantity}</Text>
            </View>
            <Text className="text-purple-600 font-bold">${product.price}</Text>
          </View>
        ))}

        <View className="flex-row justify-between items-center mt-2 pt-2 border-t border-gray-100">
          <View className={`px-3 py-1 rounded-full ${badge}`}>
            <Text className={`text-xs font-semibold ${text}`}>{item.status}</Text>
          </View>
          <Text className="font-bold text-black">Total: ${item.total}</Text>
        </View>
      </View>
    );
  };

  if (orders.length === 0) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-100">
        <Feather name="package" size={64} color="gray" />
        <Text className="text-gray-500 text-lg mt-4">No orders yet</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="bg-white pt-4 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-center flex-1 text-black mr-8">My Orders</Text>
      </View>

      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}