import { View, Text, ScrollView, Image, Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import {images } from '../../constants'
import FormField from '../../components/FormField'
import CustomButton from '../../components/CustomButton'

import {createUser} from '../../lib/appwrite'
import {Link} from 'expo-router'
import { router } from 'expo-router'

const SignUp = () => {
  const [form ,setForm] = useState({
    username:'',
    email: '',
    password: ''

  })

  const [isSubmitting, setisSubmitting] = useState(false)

  const submit = async() => {

    if(!form.username || !form.email || !form.password ){
      Alert.alert('Error','Please fill in all the fields')
    }

    setisSubmitting(true);
    
    try{
      const result = await createUser(form.email , form.password , form.username)

      router.replace('/home')
    } catch (error){
      Alert.alert('Error',error.message)

    } finally {
      setisSubmitting(false)
    }

  }

   
  return (
    <SafeAreaView className="bg-primary h-full">
      <ScrollView>
        <View className="w-full justify-center min-h-[85vh] px-4 my-6">
          <Image source={images.clocklogo}
            className="w-[250px] w-full h-[100px]"
            resizeMode="contain"/>

            <Text className="text-1xl text-white text-semibold font-psemibold ml-10"><Text className="text-2xl">Sign Up</Text>   to never miss a beat</Text>
            <Text className="text-2xl text-white text-semibold font-psemibold ml-20"> (or an alarm)! </Text>

            <FormField 
              title="Username"
              value={form.username}
              handleChangeText={(e) => setForm({ ...form , username : e})}
              otherStyles="mt-10"
              
            
            />
            
            
            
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
              title="Sign Up"
              handlePress={submit}
              containerStyles="mt-10"
              isLoading={isSubmitting}
           />

           <View className="justify-center pt-5 flex-row gap -2">
            <Text className ="text-lg text-white font-pregular text-0.5xl">
              Have an account already?
            </Text>
            <Link href="/sign-in" className="text-lg font-psemibold text-secondary pl-3 ">Sign In</Link>

           </View>

           <View className="justify-center pt-5 flex-row gap -2">
              <Link href="/" className="text-lg font-pregular text-secondary pl-3 ">Onboarding Screen</Link>
           </View>


        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignUp