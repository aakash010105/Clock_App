import { StatusBar } from 'expo-status-bar';
import {Image, ScrollView, Text, View } from 'react-native';
import {Redirect , router} from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';


import { images } from '../constants';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import CustomButton from '../components/CustomButton';

export default function App() {
  return (
    <SafeAreaView className = "bg-primary h-full" >
      <ScrollView contentConatainerStyle ={{height:'100%'}}>
        <View className="w-full justify-center items-center min-h-[90vh] px-4" >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
  <Text style={{ color: '#06acff', fontSize: 30, marginRight: 5 }}>EchoTime</Text>
  <Image
    source={images.clocklogo}
    style={{ width: 120, height: 150 }} // Adjust width and height as needed
    resizeMode="contain"
  />
</View>
          
          
          <Image 
            source={images.clocklanding}
            className="max-w-[400px] w-full h-[300px]"
            resizeMode="contain"
          />

          <View className ='relative mt-5'>
            <Text className="text-3xl font-bold text-center " style={{ color: "#06ACFF" }}>S.T.A.Rs </Text>
          <Image source={images.path} 
          className ="w-[130px] h-[20px] absolute-bottom-2" resizeMode="contain"  />
          </View>

          <Text className = "text-sm fontpregular text-gray-100 mt-7 text-center"> <Text className = "font-bold">EchoTime</Text> – A smart alarm clock set to revolutionize the way we wake up, 
          giving even the roosters a run for their money!</Text>
          <CustomButton 
            title = "Continue with Email"
            handlePress= {() => router.push('/sign-in')}
            containerStyles ="w-full mt-7"
        
          />
          

        </View>

      </ScrollView>

      <StatusBar backgroundColor='#161622' style='light' />
      
    </SafeAreaView>
  );
}

