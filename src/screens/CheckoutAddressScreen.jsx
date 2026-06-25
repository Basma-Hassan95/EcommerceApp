import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '../contexts/CartContext';

export default function CheckoutAddressScreen({ navigation }) {
  const { cartItems } = useCart();

  return (
    <View className="flex-1 bg-gray-100">
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold flex-1 text-center mr-8">Delivery Address</Text>
      </View>

      <ScrollView className="p-4">
        {/* Delivery Address */}
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-lg font-bold mb-2">Delivery Address</Text>
          <Text className="text-gray-700">216 St Paul's Rd, London N1 2LL, UK</Text>
          <Text className="text-gray-700 mt-1">Contact: +44-7842232</Text>
          <TouchableOpacity className="mt-2">
            <Text className="text-purple-600 font-semibold">Change Address</Text>
          </TouchableOpacity>
        </View>

        {/* Items List */}
        <Text className="text-lg font-bold mb-2">Your Items</Text>
        {cartItems.map((item) => (
          <View key={`${item._id || item.id}-${item.selectedSize}`} className="bg-white rounded-lg p-4 mb-3">
            <View className="flex-row">
              <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg mr-3" />
              <View className="flex-1">
                <Text className="font-bold text-base">{item.name}</Text>
                <Text className="text-gray-500">Size: {item.selectedSize}</Text>
                <Text className="text-purple-600 font-bold mt-1">${item.price}</Text>
              </View>
            </View>
          </View>
        ))}

        <TouchableOpacity
          onPress={() => navigation.navigate('CheckoutPayment')}  // ✅ Step 3: Payment
          className="bg-purple-600 py-4 rounded-lg mb-8"
        >
          <Text className="text-white text-center font-bold text-lg">Proceed to Payment</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}