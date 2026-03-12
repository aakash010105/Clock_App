import { View, Text, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import {images } from '../../constants'
import FormField from '../../components/FormField'
import CustomButton from '../../components/CustomButton'

import {Link} from 'expo-router'
import { router } from 'expo-router'
import { signIn } from '../../lib/appwrite'

import { Alert } from 'react-native';

const SignIn = () => {
  const [form ,setForm] = useState({
    email: '',
    password: ''

  })

  const [isSubmitting, setisSubmitting] = useState(false)

  const submit = async () => {
    if (!form.email || !form.password) {
        Alert.alert('Error', 'Please fill in all the fields');
        return; // Exit the function to avoid further execution
    }

    setisSubmitting(true);

    try {
        // Check for an existing session
        const currentSession = await account.get(); // Fetches the current session

        if (currentSession) {
            // If a session exists, delete it to close the active session
            await account.deleteSession('current'); // Logs out the user by deleting the active session
        }

        // Create a new session after closing the active one
        await signIn(form.email, form.password);

        router.replace('/home');
    } catch (error) {
        Alert.alert('Error', error.message || 'An error occurred during sign-in');
    } finally {
        setisSubmitting(false);
    }
};


   
  return (
    <SafeAreaView className="bg-primary h-full">
      <ScrollView>
        <View className="w-full justify-center min-h-[85vh] px-4 my-6">
          <Image source={images.clocklogo}
            className="w-[250px] w-full h-[100px]"
            resizeMode="contain"/>

            <Text className="text-2xl text-white text-semibold font-psemibold ml-4">Log in & make some noise!</Text>

            <FormField 
              title="Email"
              value={form.email}
              handleChangeText={(e) => setForm({ ...form , email : e})}
              otherStyles="mt-7"
              keyboardType="email-address"
            
            />

           <FormField 
              title="Password"
              value={form.password}
              handleChangeText={(e) => setForm({ ...form , password : e})}
              otherStyles="mt-7"
              
            
            />
            <CustomButton 
              title="Sign In"
              handlePress={submit}
              containerStyles="mt-10"
              isLoading={isSubmitting}
           />

           <View className="justify-center pt-5 flex-row gap -2">
            <Text className ="text-lg text-white font-pregular text-0.5xl">
              Don't have an account? 
            </Text>
            <Link href="/sign-up" className="text-lg font-psemibold text-secondary pl-3 ">Sign Up</Link>

           </View>

           <View className="justify-center pt-5 flex-row gap -2">
              <Link href="/" className="text-lg font-pregular text-secondary pl-3 ">Onboarding Screen</Link>
           </View>


        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignIn