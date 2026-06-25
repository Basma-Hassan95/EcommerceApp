import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '../contexts/CartContext';
import { useNavigation } from '@react-navigation/native';

export default function CartScreen() {
  const navigation = useNavigation();
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();

<<<<<<< HEAD
  const getId = (item) => item._id || item.id;  // ✅ helper

  const renderCartItem = ({ item }) => (
    <View className="flex-row p-4 bg-white mb-2 rounded-lg mx-4">
      <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg" />
=======
  const renderCartItem = ({ item }) => (
    <View className="flex-row p-4 bg-white mb-2 rounded-lg mx-4">
      <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg" />
      
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
      <View className="flex-1 ml-3">
        <Text className="font-bold text-lg">{item.name}</Text>
        <Text className="text-gray-500">Size: {item.selectedSize}</Text>
        <Text className="text-purple-600 font-bold">${item.price}</Text>
<<<<<<< HEAD
        <View className="flex-row items-center mt-2">
          <TouchableOpacity
            onPress={() => updateQuantity(getId(item), item.selectedSize, item.quantity - 1)}
=======
        
        <View className="flex-row items-center mt-2">
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
            className="bg-gray-200 px-3 py-1 rounded"
          >
            <Text className="text-lg">-</Text>
          </TouchableOpacity>
<<<<<<< HEAD
          <Text className="mx-4 text-lg">{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => updateQuantity(getId(item), item.selectedSize, item.quantity + 1)}
=======
          
          <Text className="mx-4 text-lg">{item.quantity}</Text>
          
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
            className="bg-gray-200 px-3 py-1 rounded"
          >
            <Text className="text-lg">+</Text>
          </TouchableOpacity>
<<<<<<< HEAD
          <TouchableOpacity
            onPress={() => removeFromCart(getId(item), item.selectedSize)}
=======
          
          <TouchableOpacity
            onPress={() => removeFromCart(item.id, item.selectedSize)}
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
            className="ml-auto"
          >
            <Feather name="trash-2" size={20} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 justify-center items-center">
        <Feather name="shopping-bag" size={64} color="gray" />
        <Text className="text-gray-500 text-lg mt-4">Cart is empty</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
<<<<<<< HEAD
        keyExtractor={(item) => `${getId(item)}-${item.selectedSize}`}  // ✅ unique key
        contentContainerStyle={{ paddingTop: 16 }}
      />
      <View className="bg-white p-4 border-t border-gray-200">
        <View className="flex-row justify-between mb-4">
          <Text className="text-lg font-bold">Total:</Text>
          <Text className="text-2xl font-bold text-purple-600">${getTotalPrice()}</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('CheckoutBag')}
          className="bg-purple-600 py-4 rounded-full"
        >
          <Text className="text-white text-center font-bold text-lg">Checkout</Text>
=======
        keyExtractor={(item) => `${item.id}-${item.selectedSize}`}
        contentContainerStyle={{ paddingTop: 16 }}
      />

      <View className="bg-white p-4 border-t border-gray-200">
        <View className="flex-row justify-between mb-4">
          <Text className="text-lg font-bold">Total:</Text>
          <Text className="text-2xl font-bold text-purple-600">
            ${getTotalPrice()}
          </Text>
        </View>
        
        <TouchableOpacity 
         onPress={() => navigation.navigate('CheckoutAddress')}
        className="bg-purple-600 py-4 rounded-full">
          <Text className="text-white text-center font-bold text-lg">
            Checkout
          </Text>
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
        </TouchableOpacity>
      </View>
    </View>
  );
}