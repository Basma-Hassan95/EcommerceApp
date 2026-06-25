<<<<<<< HEAD
import { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { fetchProducts } from '../services/api';  // ✅ backend se
import { categories } from '../constants/products'; // sirf categories local
import ProductCard from '../components/ProductCard';

export default function ShopScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Backend se products fetch karo
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(Array.isArray(data) ? data : data.products || []);
      } catch (err) {
        console.log('ShopScreen fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const getFilteredProducts = () => {
    let filtered = [...products];

    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    if (minPrice) filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
    if (maxPrice) filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
    if (sortBy === 'price_asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') filtered.sort((a, b) => b.price - a.price);

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  const sortOptions = [
    { label: 'Newest',            value: 'newest' },
    { label: 'Price: Low → High', value: 'price_asc' },
    { label: 'Price: High → Low', value: 'price_desc' },
  ];

  return (
    <View className="flex-1 bg-gray-100">

      {/* Search Bar + Filter */}
      <View className="flex-row items-center p-4 bg-white">
        <View className="flex-1 flex-row items-center bg-gray-100 rounded-xl px-3 mr-2">
          <Feather name="search" size={18} color="#9ca3af" />
          <TextInput
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 p-3 ml-1"
            placeholderTextColor="#9ca3af"
          />
        </View>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="bg-purple-600 px-4 py-3 rounded-xl flex-row items-center"
        >
          <Feather name="sliders" size={16} color="white" />
          <Text className="text-white ml-1 font-semibold">Filter</Text>
        </TouchableOpacity>
      </View>

      {/* Active filter chip */}
      {selectedCategory !== 'All' && (
        <View className="px-4 py-2 flex-row">
          <View className="flex-row items-center bg-purple-100 rounded-full px-3 py-1">
            <Text className="text-purple-700 font-semibold text-sm">{selectedCategory}</Text>
            <TouchableOpacity onPress={() => setSelectedCategory('All')} className="ml-2">
              <Feather name="x" size={14} color="#7c3aed" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Loading */}
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#9333ea" />
          <Text className="text-gray-400 mt-3">Products load ho rahe hain...</Text>
        </View>
      ) : (
        <>
          <Text className="px-4 py-2 text-gray-500 text-sm">{filteredProducts.length} products found</Text>

          {filteredProducts.length === 0 ? (
            <View className="flex-1 items-center justify-center">
              <Feather name="shopping-bag" size={48} color="#d1d5db" />
              <Text className="text-gray-400 mt-3 text-base">No products found</Text>
            </View>
          ) : (
            <FlatList
              data={filteredProducts}
              keyExtractor={(item) => item._id || item.id?.toString()}
              numColumns={2}
              columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 8 }}
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  onPress={() => navigation.navigate('ProductDetailsScreen', { product: item })}
                />
              )}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          )}
        </>
      )}

      {/* Filter Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold">Filters</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Feather name="x" size={24} color="gray" />
              </TouchableOpacity>
            </View>

            {/* Sort By */}
            <Text className="font-semibold mb-2 text-gray-700">Sort By</Text>
            <View className="flex-row flex-wrap mb-4">
              {sortOptions.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => setSortBy(opt.value)}
                  className={`px-3 py-2 rounded-full mr-2 mb-2 ${sortBy === opt.value ? 'bg-purple-600' : 'bg-gray-200'}`}
                >
                  <Text className={`text-sm font-semibold ${sortBy === opt.value ? 'text-white' : 'text-gray-700'}`}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Category */}
            <Text className="font-semibold mb-2 text-gray-700">Category</Text>
            <View className="flex-row flex-wrap mb-4">
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 rounded-full mr-2 mb-2 ${selectedCategory === cat ? 'bg-purple-600' : 'bg-gray-200'}`}
                >
                  <Text className={`text-sm font-semibold ${selectedCategory === cat ? 'text-white' : 'text-gray-700'}`}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Price Range */}
            <Text className="font-semibold mb-2 text-gray-700">Price Range</Text>
            <View className="flex-row mb-6">
              <TextInput
                placeholder="Min $"
                value={minPrice}
                onChangeText={setMinPrice}
                keyboardType="numeric"
                className="flex-1 border border-gray-300 rounded-xl p-3 mr-2 text-center"
              />
              <TextInput
                placeholder="Max $"
                value={maxPrice}
                onChangeText={setMaxPrice}
                keyboardType="numeric"
                className="flex-1 border border-gray-300 rounded-xl p-3 ml-2 text-center"
              />
            </View>

            {/* Buttons */}
            <View className="flex-row">
              <TouchableOpacity
                onPress={() => { setSelectedCategory('All'); setMinPrice(''); setMaxPrice(''); setSortBy('newest'); }}
                className="flex-1 bg-gray-200 py-3 rounded-xl mr-2 items-center"
              >
                <Text className="font-bold text-gray-700">Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                className="flex-1 bg-purple-600 py-3 rounded-xl ml-2 items-center"
              >
                <Text className="text-white font-bold">Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
=======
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
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
}