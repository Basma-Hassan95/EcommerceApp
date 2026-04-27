import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';


export default function ForgotPasswordScreen({navigation}){
    const [email, setEmail] = useState('');

    return(
        <View className="flex-1 bg-white p-6 justify-center">
                <Text className="text-3xl font-bold text-center mb-2">Forgot Password</Text>
                 <Text className="text-gray-500 text-center mb-8">
                       We will send you a message to set or reset your new password
                 </Text>

                 {/* Email */}

                 <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-6">
                        <Feather name="mail" size={20} color="#9ca3af" />

                        <TextInput
                          placeholder="Enter your Email Address"
                          value={email}
                          onChangeText={setEmail}
                          className="flex-1 p-3 ml-2"
                          autoCapitalize='none'
                          keyboardType="email-address"

                        />
                 </View>

                    {/* Submit Button */}
                 <TouchableOpacity className="bg-purple-600 py-3 rounded-lg mb-4">
                        <Text className="text-white text-center font-bold">Submit</Text>
                 </TouchableOpacity>

                  {/* Back to Login */}
                 <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                      <Text className="text-purple-600 text-center">Back to Login</Text>
                   </TouchableOpacity>
    
        </View>
    )
}