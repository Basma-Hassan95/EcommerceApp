<<<<<<< HEAD
import { View, Text, ScrollView, FlatList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';  // ✅ backend se
import { categories } from '../constants/products'; // sirf categories local

const HomeScreen = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Backend se products fetch karo
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        // Backend array ya {products: [...]} dono handle karo
        setProducts(Array.isArray(data) ? data : data.products || []);
      } catch (err) {
        setError('Products load nahi ho sake');
        console.log('Products fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>

      {/* Search Bar */}
      <View className="px-4 pt-4 pb-2 bg-white">
        <View className="flex-row items-center bg-gray-100 rounded-xl px-3 py-2">
          <Feather name="search" size={18} color="#9ca3af" />
          <TextInput
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 ml-2 text-gray-800"
            placeholderTextColor="#9ca3af"
          />
        </View>
      </View>

      {/* Hero Banner */}
      <View className="mx-4 mt-4 rounded-2xl bg-purple-600 p-6 overflow-hidden">
        <Text className="text-white text-xs font-semibold tracking-widest uppercase mb-1">Limited Offer</Text>
        <Text className="text-white text-3xl font-bold">50% OFF</Text>
        <Text className="text-purple-200 text-base mt-1">On everything today</Text>
        <TouchableOpacity className="bg-white px-5 py-2 rounded-full mt-4 self-start">
          <Text className="text-purple-600 font-bold">Shop Now</Text>
        </TouchableOpacity>
        <View className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-purple-500 opacity-40" />
        <View className="absolute -right-4 top-10 w-20 h-20 rounded-full bg-purple-400 opacity-30" />
      </View>

      {/* Categories */}
      <View className="mt-6 px-4">
        <Text className="text-lg font-bold text-gray-900 mb-3">Categories</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedCategory(item)}
              className={`px-4 py-2 rounded-full mr-2 ${
                selectedCategory === item ? 'bg-purple-600' : 'bg-white border border-gray-200'
              }`}
            >
              <Text className={`font-semibold ${selectedCategory === item ? 'text-white' : 'text-gray-700'}`}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Flash Sale Banner */}
      <View className="mx-4 mt-6 rounded-2xl bg-orange-50 border border-orange-100 p-4 flex-row items-center justify-between">
        <View>
          <Text className="text-orange-500 font-bold text-xs uppercase tracking-wide">Flash Sale</Text>
          <Text className="text-gray-900 font-bold text-lg mt-1">New Arrivals</Text>
          <Text className="text-gray-500 text-sm">Fresh drops every week</Text>
        </View>
        <View className="bg-orange-500 rounded-xl px-4 py-2">
          <Text className="text-white font-bold">Explore</Text>
        </View>
      </View>

      {/* Products Grid */}
      <View className="px-4 mt-6 mb-6">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-bold text-gray-900">
            {selectedCategory === 'All' ? 'Popular Products' : selectedCategory}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Shop')}>
            <Text className="text-purple-600 font-semibold">See All</Text>
          </TouchableOpacity>
        </View>

        {/* Loading */}
        {loading && (
          <View className="items-center py-12">
            <ActivityIndicator size="large" color="#9333ea" />
            <Text className="text-gray-400 mt-3">Products load ho rahe hain...</Text>
          </View>
        )}

        {/* Error */}
        {error && !loading && (
          <View className="items-center py-12">
            <Feather name="wifi-off" size={48} color="#d1d5db" />
            <Text className="text-gray-400 mt-3">{error}</Text>
          </View>
        )}

        {/* Products */}
        {!loading && !error && filteredProducts.length === 0 && (
          <View className="items-center py-12">
            <Feather name="shopping-bag" size={48} color="#d1d5db" />
            <Text className="text-gray-400 mt-3">Koi product nahi mila</Text>
          </View>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item._id || item.id?.toString()}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() => navigation.navigate('ProductDetailsScreen', { product: item })}
              />
            )}
            scrollEnabled={false}
          />
        )}
      </View>

    </ScrollView>
  );
};

export default HomeScreen;
=======
import { View, Text, ScrollView,FlatList, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import {useState} from 'react';
import { useNavigation } from '@react-navigation/native';
import ProductCard from '../components/ProductCard';
import {products, categories} from '../constants/products';

const HomeScreen = () => {
const navigation = useNavigation();
    const [selectedCategory, setSelectedCategory] = useState("All")
    

    const filteredProducts = selectedCategory === "All" ? products : products.filter(p=>p.category === selectedCategory);
  return (
    <ScrollView clasName="flex-1 bg-gray-50">
        {/* Banner Section */}

        <View clasName="bg-purple-600 mx-4 mt-4 rounded-2xl p-6">
            <Text clasName="text-white text-2xl font-bold">50% off</Text>
            <Text clasName="text-white text-lg mt-1">On everything today</Text>
            <TouchableOpacity clasName="bg-white px-4 py-2 rounded-full w-28 mt-3">
                <Text className="text-purple-600 font-semibold text-center">Get Now</Text>
                </TouchableOpacity> 

        </View>

        {/* Categories Section */}

        <View clasName="mt-4 px-4">
             <Text clasName="text-lg font-bold mb-3">Categories</Text>
             <FlatList
             horizontal
             showsHorizontalScrollIndicator={false}
             data={categories}
             keyExtractor={(item) => item}
             renderItem={({item})=>(
                <TouchableOpacity onPress={() => selectedCategory(item)}
                clasName={`px-4 py-2 rounded-full mr-2 ${
                    selectedCategory === item ? 'bg-purple-600' : 'bg-gray-200'
                }`}
                >
                    <Text clasName={selectedCategory === item ? 'text-white' : 'text-gray-800'}>
                        {item}
                    </Text>
                    
                </TouchableOpacity>
             )} 
             />
        </View>

        {/* Products Grid */}

        <View clasName='px-4 mt-4'>
            <View clasName='flex-row justify-between items-center mb-3'>
                <Text clasName='text-lg font-bold'>Popular</Text>
                <TouchableOpacity>
            <Text className="text-purple-600">See All</Text>
          </TouchableOpacity>
            </View>

            <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={{justifyContent: 'space-between'}}
            renderItem={({item}) => <ProductCard product={item}  onPress={() => navigation.navigate('ProductDetailsScreen', { product: item })}/>}
            scrollEnabled={false}
            />
        </View>

    </ScrollView>
  )
}

export default HomeScreen
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
