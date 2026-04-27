import { View, Text, TextInput, TouchableOpacity, ScrollView, Touchable } from 'react-native';
import { use, useState } from 'react';
import { Feather, FontAwesome } from '@expo/vector-icons';

export default function LoginScreen({navigation}){
    
    const[email,setEmail] = useState('');
    const[password,setPassword] = useState('');
    



    return(
        <View className="flex-1 bg-white p-6 justify-center">
            <Text className="text-3xl font-bold text-center mb-2">Welcome Back!</Text>
            <Text className="text-gray-500 text-center mb-8">Sign in to continue</Text>

            {/* Email */}

            <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
              <Feather name='mail' size={20} color="#9ca3af"/>
              <TextInput
               placeholder='Username or Email'
               value={email}
               onChangeText={setEmail}
               className="flex-1 p-3 ml-2"
               autoCapitalize="none"
              />
            </View>

            {/* password */}

            <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-2">
                <Feather name='lock' size={20} color="#9ca3af"/>
                <TextInput
                 placeholder='Password'
                 value={password}
                 onChangeText={setPassword}
                 secureTextEntry
                 className="flex-1 p-3 ml-2"
                />
            </View>

            {/* Forgot password */}

            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPassword')}
              className="self-end mb-6"
            >
                 <Text className="text-purple-600">Forgot Password</Text>

            </TouchableOpacity>

            {/* Login Button */}

            <TouchableOpacity onPress={() => navigation.navigate('MainApp')} className="bg-purple-600 py-3 rounded-lg mb-6">
                <Text className="text-white text-center font-bold">Login</Text>
            </TouchableOpacity>

            {/* Continue with */}

            <View className="flex-row items-center mb-6">
                     <View className="flex-1 h-px bg-gray-300" />
        <Text className="mx-3 text-gray-400">OR Continue with</Text>
        <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Social Icons */}

            <View className="flex-row justify-center space-x-8">
                <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
                   <FontAwesome name="google" size={24} color="#db4437" />
                </TouchableOpacity>
                     <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
           <FontAwesome name="facebook" size={24} color="#db4437" />
        </TouchableOpacity>
            </View>

            {/* SignUp Link */}

            <View className="flex-row justify-center mt-8">
                <Text className="text-gray-500">Dont have an acount?</Text>
                <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                    <Text className="text-purple-600 font-semibold">Sign Up</Text>
                </TouchableOpacity>

            </View>
        </View>
    );
};