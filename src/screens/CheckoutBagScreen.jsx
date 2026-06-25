import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '../contexts/CartContext';

<<<<<<< HEAD
export default function CheckoutBagScreen({ navigation }) {
  const { cartItems, getTotalPrice } = useCart();

  return (
    <View className="flex-1 bg-gray-100">
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold flex-1 text-center mr-8">Shopping Bag</Text>
      </View>

      <ScrollView className="p-4">
        {cartItems.map((item) => (
          <View key={`${item._id || item.id}-${item.selectedSize}`}>
            <View className="flex-row">
              <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg mr-3" />
              <View className="flex-1">
                <Text className="font-bold text-base">{item.name}</Text>
                <Text className="text-gray-500">Size: {item.selectedSize}</Text>
                <Text className="text-gray-500">Qty: {item.quantity}</Text>
                <Text className="text-purple-600 font-bold mt-1">${item.price}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* Order Summary */}
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-lg font-bold mb-2">Order Summary</Text>
          <View className="flex-row justify-between mb-1">
            <Text className="text-gray-500">Order Amount</Text>
            <Text>${getTotalPrice()}</Text>
          </View>
          <View className="flex-row justify-between mb-1">
            <Text className="text-gray-500">Delivery Fee</Text>
            <Text className="text-green-600">Free</Text>
          </View>
          <View className="flex-row justify-between mt-2 pt-2 border-t border-gray-200">
            <Text className="font-bold">Order Total</Text>
            <Text className="font-bold text-purple-600">${getTotalPrice()}</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('CheckoutAddress')}  // ✅ Step 2: Address
          className="bg-purple-600 py-4 rounded-lg mb-8"
        >
          <Text className="text-white text-center font-bold text-lg">Proceed to Address</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
=======

export default function CheckoutBagScreen({navigation}){
    const {cartItems, getTotalPrice} = useCart();

    return(
        <View className="flex-1 bg-gray-100">
               <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">

                <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                    <Feather name="arrow-left" size={24} color="black"/>

                </TouchableOpacity>
                <Text className="text-xl font-bold flex-1 text-center mr-8">Shopping Bag</Text>

               </View>

               <ScrollView className="p-4">
                {cartItems.map((item) =>(
                    <View key={item.id} className="bg-white rounded-lg p-4 mb-3">
                        <View className="flex-row">
                            <Image source={{uri: item.image}} className="w-20 h-20 rounded-lg mr-3"/>

                            <View className="flex-1">
                                <Text className="font-bold text-base">{item.name}</Text>
                                <Text className="text-gray-500">Checked Single-Breasted Blazer</Text>
                                <Text className="text-gray-500">Size 42</Text>
                                <Text className="text-gray-500">Qty 1</Text>
                                <Text className="text-purple-600 mt-1">Delivery by 10 May 2026</Text>
                            </View>
                        </View>
                        <View className="flex-row justify-between mt-3 pt-2 border-t border-gray-100">
                            <TouchableOpacity>
                                <Text className="text-purple-600">Apply Coupons</Text>
                            </TouchableOpacity>
                             <TouchableOpacity>
                            <Text className="text-purple-600">Select</Text>
                              </TouchableOpacity>

                        </View>

                    </View>
                ))}

                {/* Order Payment Details */}

                <View className="bg-white rounded-lg p-4 mb-4">
                      <Text className="text-lg font-bold mb-2">Order Payment Details</Text>
                      <View className="flex-row justify-between mb-1">
                           <Text>Order Amounts</Text>
                           <Text>${getTotalPrice()}</Text>
                      </View>
                      <View className="flex-row justify-between mb-1">
                        <Text>Convenience</Text>
                        <Text>$0</Text>
                      </View>
                      <TouchableOpacity className="mb-1">
                        <Text className="text-purple-600">Apply Coupon</Text>
                      </TouchableOpacity>
                      <View className="flex-row justify-between">
                        <Text>Delivery Fee</Text>
                        <Text>Free</Text>
                      </View>

                      <View className="flex-row justify-between mt-2 pt-2 border-t border-gray-200">
                        <Text className="font-bold">Order Total</Text>
                        <Text className="font-bold text-purple-600">${getTotalPrice()}</Text>

                      </View>

                      <TouchableOpacity className="mt-2">
                        <Text className="text-purple-600">EMI Available Details</Text>

                      </TouchableOpacity>
                </View>

                <TouchableOpacity
                   onPress={() => navigation.navigate("CheckoutPayment")}
                   className="bg-purple-600 py-4 rounded-lg mb-8"
                >
                    <Text className="text-white text-center font-bold text-lg">Proceed to Payment</Text>
                </TouchableOpacity>

               </ScrollView>
        </View>
    )
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
}