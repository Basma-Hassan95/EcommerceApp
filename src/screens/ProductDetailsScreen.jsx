<<<<<<< HEAD
import { View, Text, TouchableOpacity, ScrollView, Image, Alert } from 'react-native'
import { useState } from 'react'
=======
	import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

<<<<<<< HEAD
const ProductDetailsScreen = ({ route }) => {
  const { product } = route.params;
  const [selectedSize, setSelectedSize] = useState('M');
  const { addtoCart } = useCart();
  const navigation = useNavigation();
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const productId = product._id || product.id;   // ✅ backend _id
  const inWishlist = isInWishlist(productId);

  const handleAddToCart = () => {
    addtoCart(product, selectedSize);
    Alert.alert('Added to Cart ✓', `${product.name} (${selectedSize}) added successfully`);
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(product);
    }
  };

  // Rating stars
  const renderStars = (rating) => {
    const full = Math.floor(rating);
    return Array.from({ length: 5 }, (_, i) => (
      <Feather
        key={i}
        name="star"
        size={14}
        color={i < full ? '#f59e0b' : '#d1d5db'}
        style={{ marginRight: 2 }}
      />
    ));
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Hero Image ── */}
        <View className="relative">
          <Image
            source={{ uri: product.image }}
            className="w-full h-96"
            resizeMode="cover"
          />

          {/* Gradient overlay top */}
          <View className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/40 to-transparent" />

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="absolute top-12 left-4 bg-white/90 p-2 rounded-full shadow"
          >
            <Feather name="arrow-left" size={22} color="#1f2937" />
          </TouchableOpacity>

          {/* Wishlist Button */}
          <TouchableOpacity
            onPress={handleWishlist}
            className={`absolute top-12 right-4 p-2 rounded-full shadow ${inWishlist ? 'bg-red-50' : 'bg-white/90'}`}
          >
            <Feather
              name="heart"
              size={22}
              color={inWishlist ? '#ef4444' : '#6b7280'}
            />
          </TouchableOpacity>

          {/* Category Badge */}
          <View className="absolute bottom-4 left-4 bg-purple-600 px-3 py-1 rounded-full">
            <Text className="text-white text-xs font-semibold">{product.category}</Text>
          </View>
        </View>

        {/* ── Product Info Card ── */}
        <View className="px-5 pt-5">

          {/* Name + Price Row */}
          <View className="flex-row justify-between items-start">
            <Text className="text-2xl font-bold text-gray-900 flex-1 mr-4">{product.name}</Text>
            <Text className="text-2xl font-bold text-purple-600">${product.price}</Text>
          </View>

          {/* Rating Row */}
          <View className="flex-row items-center mt-2">
            <View className="flex-row">{renderStars(product.rating)}</View>
            <Text className="text-gray-500 text-sm ml-2">{product.rating} rating</Text>
            <View className="w-1 h-1 bg-gray-300 rounded-full mx-2" />
            <Text className="text-gray-500 text-sm">128 reviews</Text>
          </View>

          {/* Divider */}
          <View className="h-px bg-gray-100 my-4" />

          {/* Size Selector */}
          <View className="mb-5">
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-base font-bold text-gray-900">Select Size</Text>
              <TouchableOpacity>
                <Text className="text-purple-600 text-sm font-semibold">Size Guide</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row gap-2">
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-xl items-center justify-center border-2 ${
                    selectedSize === size
                      ? 'bg-purple-600 border-purple-600'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <Text className={`font-bold text-sm ${selectedSize === size ? 'text-white' : 'text-gray-700'}`}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Description */}
          <View className="mb-5">
            <Text className="text-base font-bold text-gray-900 mb-2">Description</Text>
            <Text className="text-gray-500 leading-6 text-sm">{product.description}</Text>
          </View>

          {/* Delivery Info */}
          <View className="bg-gray-50 rounded-2xl p-4 mb-6">
            <View className="flex-row items-center mb-3">
              <View className="bg-purple-100 p-2 rounded-full mr-3">
                <Feather name="truck" size={16} color="#9333ea" />
              </View>
              <View>
                <Text className="text-gray-900 font-semibold text-sm">Free Delivery</Text>
                <Text className="text-gray-400 text-xs">Orders over $50</Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <View className="bg-purple-100 p-2 rounded-full mr-3">
                <Feather name="refresh-cw" size={16} color="#9333ea" />
              </View>
              <View>
                <Text className="text-gray-900 font-semibold text-sm">Easy Returns</Text>
                <Text className="text-gray-400 text-xs">30-day return policy</Text>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* ── Sticky Bottom Bar ── */}
      <View className="px-5 py-4 bg-white border-t border-gray-100 flex-row gap-3">
        {/* Wishlist Button */}
        <TouchableOpacity
          onPress={handleWishlist}
          className={`w-14 h-14 rounded-2xl items-center justify-center border-2 ${
            inWishlist ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
          }`}
        >
          <Feather name="heart" size={22} color={inWishlist ? '#ef4444' : '#6b7280'} />
        </TouchableOpacity>

        {/* Add to Cart */}
        <TouchableOpacity
          onPress={handleAddToCart}
          className="flex-1 bg-purple-600 rounded-2xl flex-row items-center justify-center gap-2"
          style={{ height: 56 }}
        >
          <Feather name="shopping-bag" size={20} color="white" />
          <Text className="text-white font-bold text-base">Add to Cart — ${product.price}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductDetailsScreen;
=======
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
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
