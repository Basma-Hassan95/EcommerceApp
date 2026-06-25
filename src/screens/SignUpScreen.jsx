<<<<<<< HEAD
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useState } from 'react';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { signup, isLoading } = useAuth();

  const handleSignUp = async () => {
    // Basic validation
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Sab fields fill karein');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password kam az kam 6 characters ka hona chahiye');
      return;
    }

    const result = await signup(name.trim(), email.trim(), password);

    if (result.success) {
      navigation.replace('MainApp'); // ✅ Signup ke baad seedha app mein
    } else {
      Alert.alert('Signup Failed', result.message || 'Kuch galat ho gaya');
    }
  };

  return (
    <View className="flex-1 bg-white p-6 justify-center">
      <Text className="text-3xl font-bold text-center mb-2">Create an Account</Text>
      <Text className="text-gray-500 text-center mb-8">Sign up to get started</Text>

      {/* Name */}
      <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
        <Feather name="user" size={20} color="#9ca3af" />
        <TextInput
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          className="flex-1 p-3 ml-2"
          autoCapitalize="words"
        />
      </View>

      {/* Email */}
      <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
        <Feather name="mail" size={20} color="#9ca3af" />
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          className="flex-1 p-3 ml-2"
          autoCapitalize="none"
          keyboardType="email-address"
        />
      </View>

      {/* Password */}
      <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-2">
        <Feather name="lock" size={20} color="#9ca3af" />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          className="flex-1 p-3 ml-2"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Feather name={showPassword ? "eye-off" : "eye"} size={20} color="#9ca3af" />
        </TouchableOpacity>
      </View>

      {/* Terms */}
      <Text className="text-xs text-gray-400 text-center my-4">
        By clicking the Register button, you agree to the public offer
      </Text>

      {/* Create Account Button */}
      <TouchableOpacity
        onPress={handleSignUp}
        disabled={isLoading}
        className={`py-3 rounded-lg mb-6 ${isLoading ? 'bg-purple-300' : 'bg-purple-600'}`}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white text-center font-bold">Create Account</Text>
        )}
      </TouchableOpacity>

      {/* OR Continue with */}
      <View className="flex-row items-center mb-6">
        <View className="flex-1 h-px bg-gray-300" />
        <Text className="mx-3 text-gray-400">OR Continue with</Text>
        <View className="flex-1 h-px bg-gray-300" />
      </View>

      {/* Social Icons */}
      <View className="flex-row justify-center gap-4">
        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
          <FontAwesome name="google" size={24} color="#db4437" />
        </TouchableOpacity>
        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
          <FontAwesome name="facebook" size={24} color="#4267B2" />
        </TouchableOpacity>
      </View>

      {/* Login Link */}
      <View className="flex-row justify-center mt-8">
        <Text className="text-gray-500">I Already Have an Account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text className="text-purple-600 font-semibold">Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
=======
import { View, Text, TextInput, TouchableOpacity, ScrollView, Touchable } from 'react-native';
import { use, useState } from 'react';
import { Feather, FontAwesome } from '@expo/vector-icons';

export default function SignUpScreen({navigation}){
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    return(
        <View className="flex-1 bg-white p-6 justify-center">
           <Text className="text-3xl font-bold text-center mb-2">Create an Account</Text>
           <Text className="text-gray-500 text-center mb-8">Sign up to get started</Text>

           {/* Name */}

           <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
               <Feather name='user' size={20} color="#9ca3af"/>
               <TextInput
                 placeholder='Full Name'
                 value={name}
                 onChangeText={setName}
                 className="flex-1 p-3 ml-2"
                 autoCapitalize='words'
               />
           </View>

           {/* Email */}

           <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-4">
            <Feather name="mail" size={20} color="#9ca3af"/>
            <TextInput
             placeholder='Email'
             value={email}
             onChangeText={setEmail}
             className="flex-1 p-3 ml-2"
             autoCapitalize="none"
             keyboardType="email-address"
            />
           </View>

           {/* Password */}
               
               <View className="flex-row items-center border border-gray-300 rounded-lg px-3 mb-2">
                <Feather name="lock" size={20} color="#9ca3af"/>
                <TextInput
                placeholder='Password'
                value={password}
                onChangeText={setEmail}
                secureTextEntry
                className="flex-1 p-3 ml-2"
                />
               </View>

               {/* Terms */}

               <Text className="text-xs text-gray-400 text-center my-4">
                     By clicking the Register button, you agree to the public offer
               </Text>

               {/* Registration Button */}

               <TouchableOpacity className="bg-purple-600 py-3 rounded-lg mb-6">
                     <Text className="text-white text-center font-bold">Create Account</Text>
               </TouchableOpacity>

                 {/* OR Continue with */}
               <View className="flex-row items-center mb-6">
                <View className="flex-1 h-px bg-gray-300" />
               <Text className="mx-3 text-gray-400">OR Continue with</Text>
              <View className="flex-1 h-px bg-gray-300" />
               </View>

               {/* Social Icons */}

               <View className="flex-row justify-center gap-4">
                        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
                            <FontAwesome name="google" size={24} color="#db4437" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
          <FontAwesome name="facebook" size={24} color="#4267B2" />
        </TouchableOpacity>
               </View>

               {/* Login Link */}

               <View className="flex-row justify-center mt-8">
                <Text className="text-gray-500">I Already Have an Account?</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text className="text-purple-600 font-semibold">Login</Text>
                </TouchableOpacity>

               </View>


        </View>
    )
}

>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
