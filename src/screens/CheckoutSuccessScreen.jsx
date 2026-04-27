import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '../contexts/CartContext';

export default function CheckoutSuccessScreen({navigation}){
    const {getTotalPrice, clearCat} = useCart();
    const total = getTotalPrice();
    const shipping = 30;
    const grandTotal = total + shipping;

    const handleContinue = () =>{
        clearCat(); // optional: clear cart after order
        navigation.navigate('MainApp');// go to home or orders


    }

    return(
        <View className="flex-1 bg-gray-100">
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold flex-1 text-center mr-8">Checkout</Text>
      </View>

      <View className="flex-1 justify-center items-center p-6">
        <View className="bg-green-100 p-4 rounded-full mb-6">
          <Feather name="check-circle" size={64} color="green" />
        </View>
        <Text className="text-2xl font-bold mb-2">Successfully</Text>
        <View className="bg-white rounded-lg p-4 w-full mb-6">
          <View className="flex-row justify-between mb-2">
            <Text>Order</Text>
            <Text>${total}</Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text>Shipping</Text>
            <Text>${shipping}</Text>
          </View>
          <View className="flex-row justify-between pt-2 border-t border-gray-200">
            <Text className="font-bold">Total</Text>
            <Text className="font-bold">${grandTotal}</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={handleContinue}
          className="bg-purple-600 py-4 px-8 rounded-lg"
        >
          <Text className="text-white text-center font-bold text-lg">Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
    )
}