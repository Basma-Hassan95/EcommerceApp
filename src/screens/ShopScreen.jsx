import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Modal } from 'react-native';
import { products } from '../constants/products';
import ProductCard from '../components/ProductCard';

export default function ShopScreen(){
    const [searchQuery, setSearchQuery] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [sortBy, setSortBy] = useState('newest');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('')

      // Apply filters logic

      const getFilteredProducts = () =>{
        let filtered = [...products];

        //Search

        if(searchQuery){
            filtered = filtered.filter(p=>p.name.toLowerCase().includes(searchQuery.toLowerCase()))
        }
        // Category

        if(selectedCategory !== 'All'){
            filtered = filtered.filter(p => p.category === selectedCategory)
        }

        // price range

        if(minPrice){
            filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
        }
        if(maxPrice){
            filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
        }
        // sort

        if(sortBy === 'price_asc'){
            filtered.sort((a,b) => a.price - b.price)
        }else if(sortBy === 'price_desc'){
            filtered.sort((a,b) => b.price - a.price)
        }

         // 'newest' ke liye kuch sort logic laga sakte ho (id se ya date se)
              return filtered;
      }

      const filteredProducts = getFilteredProducts();

      return(
        <View className="flex-1 bg-gray-100">

               {/* Search Bar + Filter Button */}

               <View  className="flex-row items-center p-4 bg-white">
                     <TextInput
                       placeholder='Search products...'
                       value={searchQuery}
                       onChangeText={setSearchQuery}
                       className="flex-1 border border-gray-300 rounded-lg p-3 mr-2"
                     />
                    <TouchableOpacity
                      onPress={()=>setModalVisible(true)}
                      className="bg-purple-600 px-4 py-3 rounded-lg"
                    >
                     <Text className="text-white">Filters</Text>

                    </TouchableOpacity>
               </View>

               {/* Products Grid */}

               <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={{justifyContent: 'space-between', paddingHorizontal: 8}}
                renderItem={({item}) => <ProductCard product={item}/>}
               />

            {/* Filter modal */}

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white rounded-t-3xl p-6">
                       <Text className="text-xl font-bold mb-4">Filters</Text>

                    {/* Sort By */}

                    <Text className="font-semibold mb-2">Sort By</Text>
                    <View  className="flex-row mb-4">
                        {['Newest', 'Price: Low to High', 'Price: High to Low'].map((option)=>(
                            <TouchableOpacity
                             key={option}
                  onPress={() => setSortBy(option === 'Newest' ? 'newest' : option === 'Price: Low to High' ? 'price_asc' : 'price_desc')}
                  className={`px-3 py-1 rounded-full mr-2 ${sortBy === (option === 'Newest' ? 'newest' : option === 'Price: Low to High' ? 'price_asc' : 'price_desc') ? 'bg-purple-600' : 'bg-gray-200'}`}
                            >
                                 <Text className={sortBy === (option === 'Newest' ? 'newest' : option === 'Price: Low to High' ? 'price_asc' : 'price_desc') ? 'text-white' : 'text-gray-800'}>
                                    {option}
                                 </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Category */}

                    <Text className="font-semibold mb-2">Category</Text>
                    <View className="flex-row flex-wrap mb-4">
                        {['All','Men','Women','Kids','Shoes', 'Bag', 'Other'].map((cat) => (
                            <TouchableOpacity
                            key={cat}
                            onPress={() => setSelectedCategory(cat)}
                            className={`px-3 py-1 rounded-full mr-2 mb-2 ${selectedCategory === cat ? 'bg-purple-600' : 'bg-gray-200'}`}
                            >
                                <Text>{cat}</Text>
                            </TouchableOpacity>
                        ))}

                    </View>

                    {/* Price Range */}
                    <Text className="font-semibold mb-2">Price Range</Text>
                    <View className="flex-row mb-4">
                      <TextInput
                        placeholder='Min'
                        value={minPrice}
                        onChangeText={setMinPrice}
                        keyboardType='numeric'
                        className='flex-1 border border-gray-300 rounded-lg p-2 mr-2'
                      />
                      <TextInput
                        placeholder='Max'
                        value={maxPrice}
                        onChangeText={setMaxPrice}
                        keyboardType='numeric'
                        className='flex-1 border border-gray-300 rounded-lg p-2 ml-2'
                      />
                    </View>
                    {/* Button */}

                    <View className="flex-row">
                        <TouchableOpacity onPress={() =>{
                            setSelectedCategory('All');
                            setMinPrice('');
                            setMaxPrice('');
                            setSortBy('newest');
                        }} className="flex-1 bg-gray-300 py-3 rounded-lg mr-2">
                            <Text>Reset</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                        onPress={() => setModalVisible(false)} className="flex-1 bg-purple-600 py-3 rounded-lg ml-2"
                        >
                              <Text className="text-white text-center">Apply</Text>

                        </TouchableOpacity>

                    </View>
                    </View>
                </View>
            </Modal>
        </View>
      )
}