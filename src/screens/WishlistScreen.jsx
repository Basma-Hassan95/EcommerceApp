import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useWishlist } from '../contexts/WishlistContext';
import { useNavigation } from '@react-navigation/native';

<<<<<<< HEAD
export default function WishlistScreen() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const navigation = useNavigation();

  const getItemId = (item) => item._id || item.id?.toString();  // ✅ dono handle

  const renderWishlistItem = ({ item }) => (
    <View className="flex-row p-4 bg-white mb-2 rounded-lg mx-4">
      <Image source={{ uri: item.image }} className="w-20 h-20 rounded-lg" />
      <View className="flex-1 ml-3">
        <Text className="font-bold text-lg">{item.name}</Text>
        <Text className="text-purple-600 font-bold">${item.price}</Text>
        <View className="flex-row mt-2">
          <TouchableOpacity
            onPress={() => navigation.navigate('Home', {
              screen: 'ProductDetailsScreen',
              params: { product: item }
            })}
            className="bg-purple-600 px-4 py-1 rounded mr-2"
          >
            <Text className="text-white">View</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => removeFromWishlist(getItemId(item))}  // ✅ _id use
            className="bg-red-500 px-4 py-1 rounded"
          >
            <Text className="text-white">Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (wishlistItems.length === 0) {
    return (
      <View className="flex-1 justify-center items-center">
        <Feather name="heart" size={40} color="gray" />
        <Text className="text-gray-500 text-lg mt-4">Wishlist is Empty</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <FlatList
        data={wishlistItems}
        renderItem={renderWishlistItem}
        keyExtractor={(item) => getItemId(item)}  // ✅ _id use
        contentContainerStyle={{ paddingTop: 16 }}
      />
    </View>
  );
}
=======

export default function WishlistScreen() {
          
  const {wishlistItems, removeFromWishlist} = useWishlist();
  const navigation = useNavigation();

  const renderWishlistItem = ({item})=>(
    <View className="flex-row p-4 bg-white mb-2 rounded-lg mx-4">
      <Image
      source={{uri:item.image}}
      className="w-20 h-20 rounded-lg"
      />
      <View className="flex-1 ml-3">
            <Text className="font-bold text-lg">{item.name}</Text>
            <Text className="text-purple-600 font-bold">${item.price}</Text>

            <View className="flex-row mt-2">
                   <TouchableOpacity
                        onPress={()=> navigation.navigate('Home', {
                          screen : 'ProductDetailsScreen',
                          params: {product: item}

                        })}
                         className="bg-purple-600 px-4 py-1 rounded mr-2"
                   >
                            <Text className="text-white">View</Text>
                   </TouchableOpacity>

                   <TouchableOpacity
                   onPress={() => removeFromWishlist(item.id)}
                   className="bg-red-500 px-4 py-1 rounded"
                   >
                    <Text className="text-white">Remove</Text>

                   </TouchableOpacity>
            </View>
      </View>

    </View>
  );

  if(wishlistItems.length === 0){
    return(
      <View className="flex-1 justify-center items-center">
            <Feather name='heart' size={40} color="gray"/>
            <Text className="text-gray-500 text-lg mt-4">Wishlist is Empty</Text>
      </View>
    )
  }

  return(
    <View className="flex-1 bg-gray-100">
      <FlatList
       data={wishlistItems}
       renderItem={renderWishlistItem}
       keyExtractor={(item) => item.id.toString()}
       contentContainerStyle ={{ paddingTop:16}}
      />

    </View>
  );
};
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
