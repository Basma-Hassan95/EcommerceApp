import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

const ProductCard = ({ product, onPress }) => {
  if (!product) return null;

  return (
    <TouchableOpacity
      onPress={onPress}
      className="w-44 m-2 bg-white rounded-2xl p-2 shadow-sm"
    >
      <Image
        source={{ uri: product?.image }}
        className="w-full h-44 rounded-xl"
        resizeMode="cover"
      />
      
      <Text className="text-sm font-semibold mt-2 text-gray-900" numberOfLines={1}>
        {product?.name}
      </Text>
      
      <View className="flex-row justify-between items-center mt-1">
        <Text className="text-base font-bold text-purple-600">
          ${product?.price}
        </Text>
        <Text className="text-xs text-gray-500">
          ⭐ {product?.rating || 0}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;
