import { View, Text, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { useState, useRef } from 'react';
import { Image } from 'react-native';

const {width, height} = Dimensions.get('window')

const slides = [
    {
        id: '1',
        title: 'Choose Products',
        description: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
        image: require('../../assets/images/onboarding-1.png')
    },
    {
        id: '2',
        title: 'Make Payment',
        description: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
        image: require('../../assets/images/onboarding-2.png')

    },
    {
        id:'3',
        title: 'Get your order',
        description: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
        image: require('../../assets/images/onboarding-3.png')
    }
]

export default function OnBoardingScreen({navigation}){
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);

    const goNext = () =>{
        if(currentIndex < slides.length -1){
            flatListRef.current.scrollToIndex({ index: currentIndex + 1});
            setCurrentIndex(currentIndex + 1);
        }else{
            navigation.replace('Login')
        }
    };

    const goPrev = () =>{
        if(currentIndex > 0){
            flatListRef.current.scrollToIndex({index: currentIndex - 1});
            setCurrentIndex(currentIndex - 1)
        }
    };

    const skip = () =>{
        navigation.replace('Login');
    };


    const renderItem = ({item}) =>(
        <View style={{ width, height: height * 0.8}} className="justify-center items-center p-6">
              <Image source={item.image} className="w-48 h-48 mb-6" resizeMode="contain" />
              <Text className="text-2xl font-bold text-center mb-4">{item.title}</Text>
              <Text className="text-gray-600 text-center text-base">{item.description}</Text>
        </View>
    );

    return(
         <View className="flex-1 bg-white">
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />
      
      <View className="flex-row justify-between p-6 items-center">
        <TouchableOpacity onPress={skip}>
          <Text className="text-purple-600 font-semibold">Skip</Text>
        </TouchableOpacity>
        
        <View className="flex-row space-x-2">
          {slides.map((_, i) => (
            <View key={i} className={`w-2 h-2 rounded-full mx-1 ${currentIndex === i ? 'bg-purple-600 w-4' : 'bg-gray-300'}`} />
          ))}
        </View>
        
        <View className="flex-row">
          {currentIndex > 0 && (
            <TouchableOpacity onPress={goPrev} className="mr-4">
              <Text className="text-purple-600 font-semibold">Prev</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={goNext}>
            <Text className="text-purple-600 font-semibold">{currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
    
}