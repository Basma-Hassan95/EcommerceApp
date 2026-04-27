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