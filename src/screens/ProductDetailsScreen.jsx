	import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

const ProductDetailsScreen = ({route}) => {
    const {product} = route.params;
    const [selectedSize, setSelectedSize] = useState("M");
    const { addtoCart } = useCart();  // ← addToCart function
    const navigation = useNavigation();  //  back arrow ke liye
    const {addToWishlist, isInWishlist, removeFromWishlist} = useWishlist();

    const sizes = ['S','M','L','XL','XXL']
  return (
    <ScrollView className="flex-1 bg-white">
        {/* Product Image with Heart Icon */}
        <View className='relative'>
            <Image
            source ={{uri: product.image}}
            className="w-full h-80"
            resizeMode = "cover"
            />
              {/* Back Arrow - Left side on image */}
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          className="absolute top-4 left-4 bg-black/50 p-2 rounded-full"
        >
          <Feather name="arrow-left" size={24} color="white" />
        </TouchableOpacity>

              {/* Heart Icon - Top Right on Image */}
              <TouchableOpacity
              onPress={()=> {
                if(isInWishlist(product.id)){
                  removeFromWishlist(product.id);
                  alert('Removed From Wishlist')
                }else{
                  addToWishlist(product);
                  alert('Added to wishlist')
                }
              }}
              className="absolute top-4 right-4 bg-white p-2 rounded-full"
              >
                <Feather name = {isInWishlist(product.id) ? "heart" : "heart"}size={24}
                 color={isInWishlist(product.id)? "red" : "black"} />

              </TouchableOpacity>
        </View>

        {/* Product Info */}

        <View className="p-4">
          {/* Product Name */}
          <Text className="text-2xl font-bold">{product.name}</Text>

          {/* Price and Rating */}
          <View className="flex-row justify-between items-center mt-2">
            <Text className="text-2xl font-bold text-purple-600">${product.price}</Text>
            <View className="flex-row items-center">
                 <Text className="text-yellow-500 text-lg">★★★★</Text>
            <Text className="text-yellow-500 text-lg">⭐</Text>
            <Text className="text-gray-500 ml-1">{product.rating}</Text>

            </View>

          </View>

             {/* Size Selector */}
             <View className="mt-4">
                  <Text className="text-lg font-semibold mb-2">Size</Text>
                  <View className="flex-row gap-2">
                    {sizes.map((size) => (
                      <TouchableOpacity

                      key={size}
                      onPress={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-full border ${
                        selectedSize === size ? 'bg-purple-600 border-purple-600' :'bg-white border-gray-300'
                      }`}
                      >
                           <Text className={`font-semibold ${selectedSize === size ? 'text-white' : 'text-gray-800'}`}>
                              {size}
                           </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
             </View>

              <View className="mt-4">
      <Text className="text-lg font-semibold mb-2">Description</Text>
      <Text className="text-gray-600 leading-5">
        {product.description}
      </Text>
    </View>

              {/* Add to Cart Button */}
              <TouchableOpacity
              onPress={() => {
                addtoCart(product, selectedSize)
                alert(`Added ${product.name} ${selectedSize} size to Cart`)
              }}
              className="bg-purple-600 py-4 rounded-full mt-8 flex-row justify-center items-center gap-2"
              >
                    <Feather name="shopping-bag" size={20} color="white" />
          <Text className="text-white font-bold text-lg">Add to Cart</Text>
              </TouchableOpacity>

        </View>

    </ScrollView>
  )
}

export default ProductDetailsScreen