import { View, Text, Image } from 'react-native';
import { useEffect } from 'react'

export default function SplashScreen({navigation}){
    
    useEffect(() => {
        const timer = setTimeout(()=>{
            navigation.replace('Onboarding')
        }, 2000)
        return () => clearTimeout(timer);
    }, []);


    return(
        <View className="flex-1 bg-purple-600 justify-center items-center">
            {/* Yahan apni image ya icon laga sakti ho */}
            <Text className="text-white text-5xl mb-4">🛍️</Text>
            <Text className="text-white text-2xl font-bold">EcommerceApp</Text>
            <Text className="text-white text-sm mt-2">Loading...</Text>

        </View>
    )
}