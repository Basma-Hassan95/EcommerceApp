import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
<<<<<<< HEAD
import { useAuth } from '../contexts/AuthContext';

export default function ProfileScreen({ navigation }) {
  const { user } = useAuth(); // ✅ real user data

  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('******');
  const [pincode, setPincode] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [ifscCode, setIfscCode] = useState('');

  return (
    <ScrollView className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center justify-between border-b border-gray-200">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={20} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-black">Profile</Text>
=======


export default function ProfileScreen(){

  // Personal Detail

  const [email,setEmail] = useState('aashifa@gmail.com')
  const [password, setPassword] = useState('******')

  // Business Address

  const [pincode, setPincode] = useState('450116');
  const [address, setAddress] = useState('216 St Paul Rd')
  const [city,setCity] = useState('London');
  const [state,setState] = useState('N1 2LL');
  const [country,setCountry] = useState('United Kingdom'); 
 
  // Bank Account Details

  const [accountNumber, setAccountNumber] = useState('20430xxxxx');
  const [accountHolder, setAccountHolder] = useState('Basma Hassan');
  const [ifscCode, setIfscCode] = useState('SBIN00428')


  return(
     <ScrollView className="flex-1 bg-gray-100 ">
      {/* Header */}
      <View className="bg-white pt-12 pb-4 px-4 flex-row items-center justify-between border-b border-gray-200 ">
        <TouchableOpacity>
          <Feather name="arrow-left" size={20} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-black ">Profile</Text>
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
        <TouchableOpacity onPress={() => alert('Edit Profile')} className="p-2">
          <Feather name="edit-2" size={22} color="#9333ea" />
        </TouchableOpacity>
      </View>

      <View className="p-4">
        {/* Profile Picture */}
        <View className="items-center mb-6">
          <View className="relative">
<<<<<<< HEAD
            <View className="bg-purple-100 rounded-full w-28 h-28 items-center justify-center border-2 border-purple-600">
=======
            <View className="bg-purple-100  rounded-full w-28 h-28 items-center justify-center border-2 border-purple-600">
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
              <Feather name="user" size={48} color="#9333ea" />
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 bg-purple-600 rounded-full p-2">
              <Feather name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>
<<<<<<< HEAD
          {/* ✅ Real name aur email */}
          <Text className="text-lg font-semibold text-black mt-2">
            {user?.name || 'User'}
          </Text>
          <Text className="text-gray-500">{user?.email || ''}</Text>
        </View>

        {/* Personal Details */}
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-xl font-bold text-black mb-3">Personal Details</Text>
          <Text className="text-gray-600 mb-1">Full Name</Text>
          <TextInput
            value={user?.name || ''}
            editable={false}
            className="border border-gray-200 bg-gray-50 rounded-lg p-3 mb-3 text-gray-500"
          />
          <Text className="text-gray-600 mb-1">Email Address</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text className="text-gray-600 mb-1">Password</Text>
=======
          <Text className="text-lg font-semibold text-black mt-2">Aashifa Khan</Text>
          <Text className="text-gray-500 ">Edit Profile</Text>
        </View>

        {/* Personal Details */}
        <View className=" bg-white rounded-lg p-4 mb-4">
          <Text className="text-xl font-bold text-black  mb-3">Personal Details</Text>
          <Text className="text-gray-600  mb-1">Email Address</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black "
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text className="text-gray-600  mb-1">Password</Text>
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
<<<<<<< HEAD
            className="border border-gray-300 rounded-lg p-3 mb-2 text-black"
=======
            className="border border-gray-300 rounded-lg p-3 mb-2 text-black "
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
          />
          <TouchableOpacity className="self-end">
            <Text className="text-purple-600 font-semibold">Change Password</Text>
          </TouchableOpacity>
        </View>

        {/* Business Address */}
        <View className="bg-white rounded-lg p-4 mb-4">
<<<<<<< HEAD
          <Text className="text-xl font-bold text-black mb-3">Address Details</Text>
          <Text className="text-gray-600 mb-1">Pincode</Text>
=======
          <Text className="text-xl font-bold text-black mb-3">Business Address Details</Text>
          <Text className="text-gray-600  mb-1">Pincode</Text>
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
          <TextInput
            value={pincode}
            onChangeText={setPincode}
            keyboardType="numeric"
<<<<<<< HEAD
            placeholder="Enter pincode"
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black"
          />
          <Text className="text-gray-600 mb-1">Address</Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            placeholder="Enter address"
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black"
          />
          <Text className="text-gray-600 mb-1">City</Text>
          <TextInput
            value={city}
            onChangeText={setCity}
            placeholder="Enter city"
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black"
          />
          <Text className="text-gray-600 mb-1">State</Text>
          <TextInput
            value={state}
            onChangeText={setState}
            placeholder="Enter state"
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black"
          />
          <Text className="text-gray-600 mb-1">Country</Text>
          <TextInput
            value={country}
            onChangeText={setCountry}
            placeholder="Enter country"
            className="border border-gray-300 rounded-lg p-3 text-black"
=======
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">Address</Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">City</Text>
          <TextInput
            value={city}
            onChangeText={setCity}
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">State</Text>
          <TextInput
            value={state}
            onChangeText={setState}
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600  mb-1">Country</Text>
          <TextInput
            value={country}
            onChangeText={setCountry}
            className="border border-gray-300  rounded-lg p-3 text-black "
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
          />
        </View>

        {/* Bank Account Details */}
<<<<<<< HEAD
        <View className="bg-white rounded-lg p-4 mb-4">
          <Text className="text-xl font-bold text-black mb-3">Bank Account Details</Text>
=======
        <View className="bg-white  rounded-lg p-4 mb-4">
          <Text className="text-xl font-bold text-black  mb-3">Bank Account Details</Text>
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
          <Text className="text-gray-600 mb-1">Bank Account Number</Text>
          <TextInput
            value={accountNumber}
            onChangeText={setAccountNumber}
            keyboardType="numeric"
<<<<<<< HEAD
            placeholder="Enter account number"
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black"
=======
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
          />
          <Text className="text-gray-600 mb-1">Account Holder's Name</Text>
          <TextInput
            value={accountHolder}
            onChangeText={setAccountHolder}
<<<<<<< HEAD
            placeholder="Enter holder name"
            className="border border-gray-300 rounded-lg p-3 mb-3 text-black"
          />
          <Text className="text-gray-600 mb-1">IFSC Code</Text>
          <TextInput
            value={ifscCode}
            onChangeText={setIfscCode}
            placeholder="Enter IFSC code"
            className="border border-gray-300 rounded-lg p-3 text-black"
          />
        </View>

=======
            className="border border-gray-300  rounded-lg p-3 mb-3 text-black "
          />
          <Text className="text-gray-600 -300 mb-1">IFSC Code</Text>
          <TextInput
            value={ifscCode}
            onChangeText={setIfscCode}
            className="border border-gray-300 rounded-lg p-3 text-black "
          />
        </View>


>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
        {/* Save Button */}
        <TouchableOpacity className="bg-purple-600 py-4 rounded-lg mb-8">
          <Text className="text-white text-center font-bold text-lg">Save Changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
<<<<<<< HEAD
  );
=======
  )

>>>>>>> b105360918f4709a4b8bcbc9d72105e3ddb2056e
}