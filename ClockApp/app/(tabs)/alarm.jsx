import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Alert, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // You can use any icon library you prefer

// Global array to store alarms temporarily
const alarmList = [];

const AlarmSetting = () => {
  const [time, setTime] = useState('');
  const [period, setPeriod] = useState('AM'); 
  const [alarms, setAlarms] = useState([]);

  // Function to get the current time in HH-MM AM/PM format
  const getCurrentTime = () => {
    const currentTime = new Date();
    let hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const formattedTime = `${String(hours).padStart(2, '0')}-${String(minutes).padStart(2, '0')} ${ampm}`;
    return formattedTime;
  };

  // Check every minute if the current time matches any of the set alarms
  useEffect(() => {
    const checkAlarms = setInterval(() => {
      const formattedTime = getCurrentTime();

      alarms.forEach(alarm => {
        if (alarm.time === formattedTime) {
          Alert.alert('Alarm Ringing', `It's time: ${alarm.time}`, [{ text: 'OK' }]);
        }
      });
    }, 60000); // Checks every 60 seconds

    // Cleanup the interval on component unmount
    return () => clearInterval(checkAlarms);
  }, [alarms]);

  const handleSetAlarm = () => {
    // Basic validation for time format with AM/PM
    const timePattern = /^(0[1-9]|1[0-2])-(0[0-9]|[1-5][0-9])$/;
    if (timePattern.test(time)) {
      const newAlarm = { id: Math.random().toString(), time: `${time} ${period}` };
      setAlarms([...alarms, newAlarm]);
      alarmList.push(newAlarm); // Add the alarm to the global array
      Alert.alert('Alarm Set', `Alarm is set for ${time} ${period}`, [{ text: 'OK' }]);
      setTime('');
    } else {
      Alert.alert('Invalid Time', 'Please enter a valid time in HH-MM format.', [{ text: 'OK' }]);
    }
  };

  const handleCancelAlarm = (id) => {
    const updatedAlarms = alarms.filter(alarm => alarm.id !== id);
    setAlarms(updatedAlarms);
    // Remove from the global array as well
    const index = alarmList.findIndex(alarm => alarm.id === id);
    if (index !== -1) {
      alarmList.splice(index, 1);
    }
    Alert.alert('Alarm Canceled', 'The alarm has been canceled.', [{ text: 'OK' }]);
  };

  const handleUpdateAlarm = (id) => {
    // Basic validation for time format with AM/PM
    const timePattern = /^(0[1-9]|1[0-2])-(0[0-9]|[1-5][0-9])$/;
    if (timePattern.test(time)) {
      const updatedAlarms = alarms.map(alarm => alarm.id === id ? { ...alarm, time: `${time} ${period}` } : alarm);
      setAlarms(updatedAlarms);
      // Update the global array
      const index = alarmList.findIndex(alarm => alarm.id === id);
      if (index !== -1) {
        alarmList[index] = { ...alarmList[index], time: `${time} ${period}` };
      }
      Alert.alert('Alarm Updated', `Alarm updated to ${time} ${period}`, [{ text: 'OK' }]);
      setTime('');
    } else {
      Alert.alert('Invalid Time', 'Please enter a valid time in HH-MM format.', [{ text: 'OK' }]);
    }
  };

  const renderAlarm = ({ item }) => (
    <View style={styles.alarmItem}>
      <Text style={styles.alarmText}>{item.time}</Text>
      <TouchableOpacity style={styles.iconButton} onPress={() => handleUpdateAlarm(item.id)}>
        <Icon name="edit" size={24} color="#00E6FF" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconButton} onPress={() => handleCancelAlarm(item.id)}>
        <Icon name="delete" size={24} color="#FF4D4D" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set Alarm</Text>
      <TextInput
        style={styles.input}
        placeholder="HH-MM"
        placeholderTextColor="#888"
        keyboardType="numeric"
        maxLength={5}
        value={time}
        onChangeText={setTime}
      />
      <View style={styles.periodContainer}>
        <TouchableOpacity
          style={[styles.periodButton, period === 'AM' && styles.selectedPeriod]}
          onPress={() => setPeriod('AM')}
        >
          <Text style={styles.periodText}>AM</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.periodButton, period === 'PM' && styles.selectedPeriod]}
          onPress={() => setPeriod('PM')}
        >
          <Text style={styles.periodText}>PM</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.setButton} onPress={handleSetAlarm}>
        <Text style={styles.setButtonText}>Set Alarm</Text>
      </TouchableOpacity>

      <FlatList
        data={alarms}
        keyExtractor={item => item.id}
        renderItem={renderAlarm}
        ListEmptyComponent={<Text style={styles.noAlarms}>No alarms set</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F1F1F',
    padding: 20,
  },
  title: {
    fontSize: 30,
    color: '#00E6FF',
    marginBottom: 20,
    fontFamily: 'RobotoMono-Bold',
  },
  input: {
    width: '100%',
    padding: 15,
    borderColor: '#00E6FF',
    borderWidth: 2,
    borderRadius: 15,
    color: '#FFFFFF',
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'RobotoMono-Regular',
    backgroundColor: '#2C2C2C',
  },
  periodContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  periodButton: {
    padding: 12,
    marginHorizontal: 5,
    borderColor: '#00E6FF',
    borderWidth: 2,
    borderRadius: 25,
    backgroundColor: '#1E1E1E',
  },
  selectedPeriod: {
    backgroundColor: '#00E6FF',
  },
  periodText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontFamily: 'RobotoMono-Regular',
  },
  setButton: {
    backgroundColor: '#00E6FF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginVertical: 20,
    elevation: 6, // Adds shadow for elevation
  },
  setButtonText: {
    color: '#121212',
    fontSize: 22,
    fontFamily: 'RobotoMono-Bold',
  },
  alarmItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2C2C2C',
    padding: 15,
    marginVertical: 10,
    borderRadius: 15,
    width: '100%',
    elevation: 6,
  },
  alarmText: {
    color: '#00E6FF',
    fontSize: 20,
    fontFamily: 'RobotoMono-Regular',
  },
  iconButton: {
    padding: 10,
    marginHorizontal: 5,
  },
  noAlarms: {
    color: '#B0BEC5',
    fontSize: 18,
    marginTop: 20,
  },
});

export default AlarmSetting;
