import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '../contexts/CartContext';

export default function CheckoutPaymentScreen({navigation}){

    const {getTotalPrice} = useCart();
    const total = getTotalPrice();
    const shipping = 30;
    const grandTotal = total + shipping;

    return(
        <View className="flex-1 bg-gray-100">
            <View className="bg-white pt-12 pb-4 px-4 flex-row items-center border-b border-gray-200">
                <TouchableOpacity onPress={()=>navigation.goBack()} className="p-2">
                       <Feather name='arrow-left' size={24} color="black"/>
                </TouchableOpacity>
                <Text className="text-xl font-bold flex-1 text-center mr-8">Checkout</Text>

            </View>

            <View className="flex-1 justify-between p-4">
                   <View>
                    <View  className="bg-white rounded-lg p-4 mb-4">
                    <Text className="text-lg font-bold mb-2">Shipping</Text>
                    <View className="flex-row justify-between mb-1">
                          <Text>Order</Text>
                          <Text>${total}</Text>
                    </View>
                    <View className="flex-row justify-between mb-1">
                      <Text>Shipping</Text>
                      <Text>${shipping}</Text>
                    </View>
                     <View className="flex-row justify-between mt-2 pt-2 border-t border-gray-200">
                          <Text className="font-bold">Total</Text>
                          <Text className="font-bold">${grandTotal}</Text>
                      </View>
                    </View>

                    <View className="bg-white rounded-lg p-4 mb-4">
                        <Text className="text-lg font-bold mb-2">Payment</Text>
                        <View className="flex-row items-center">
                           <View className="bg-gray-200 p-2 rounded mr-2">
                               <Text className="text-xs">VISA</Text>
                          </View>
                           <Text>*******2109</Text>
                        </View> 
                    </View>
                   </View>

                   <TouchableOpacity
                     onPress={() => navigation.navigate("CheckoutSuccess")}
                     className="bg-purple-600 py-4 rounded-lg mb-8"
                   >
                    <Text className="text-white text-center font-bold text-lg">Payment done successfully.</Text>
                   </TouchableOpacity>
            </View>

        </View>
    )
}