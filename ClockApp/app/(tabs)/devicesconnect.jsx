import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, FlatList, Modal, Button } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Use your preferred icon library

const DeviceConnection = () => {
  const [pairedDevices, setPairedDevices] = useState([
    { name: 'Siri', connected: true },
    { name: 'Smart Clock', connected: false }
  ]);
  const [nearbyDevices, setNearbyDevices] = useState(['Device 1', 'Device 2']);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [deviceType, setDeviceType] = useState(null); // Track whether Wi-Fi or Bluetooth is selected

  const showNearbyDevices = () => {
    Alert.alert('Nearby Devices', nearbyDevices.join('\n'));
  };

  const showPairedDevices = () => {
    setModalVisible(true);
  };

  const handleDeviceAction = (device) => {
    if (device.connected) {
      disconnectDevice(device.name);
    } else {
      connectDevice(device.name);
    }
  };

  const connectDevice = (deviceName) => {
    Alert.alert('Connecting to Device', `Connecting to ${deviceName}`);
    setPairedDevices(prevDevices =>
      prevDevices.map(device =>
        device.name === deviceName ? { ...device, connected: true } : device
      )
    );
  };

  const disconnectDevice = (deviceName) => {
    Alert.alert('Disconnecting from Device', `Disconnecting from ${deviceName}`);
    setPairedDevices(prevDevices =>
      prevDevices.map(device =>
        device.name === deviceName ? { ...device, connected: false } : device
      )
    );
  };

  const renderDeviceActionButton = (device) => {
    if (device.connected) {
      return (
        <TouchableOpacity
          style={[styles.actionButton, styles.disconnectButton]}
          onPress={() => handleDeviceAction(device)}
        >
          <Text style={styles.actionButtonText}>Disconnect</Text>
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity
          style={[styles.actionButton, styles.connectButton]}
          onPress={() => handleDeviceAction(device)}
        >
          <Text style={styles.actionButtonText}>Connect</Text>
        </TouchableOpacity>
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Device Connection</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={showNearbyDevices}>
          <Icon name="wifi" size={24} color="#00E6FF" />
          <Text style={styles.buttonText}>Wi-Fi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={showNearbyDevices}>
          <Icon name="bluetooth" size={24} color="#00E6FF" />
          <Text style={styles.buttonText}>Bluetooth</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={showPairedDevices}>
          <Icon name="add" size={24} color="#00E6FF" />
          <Text style={styles.buttonText}>Paired Devices</Text>
        </TouchableOpacity>
      </View>

      {/* Modal for Paired Devices */}
      <Modal
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Paired Devices</Text>
            <FlatList
              data={pairedDevices}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <View style={styles.deviceItem}>
                  <Text style={styles.deviceText}>{item.name}</Text>
                  {renderDeviceActionButton(item)}
                </View>
              )}
              ListEmptyComponent={<Text style={styles.noDevices}>No paired devices</Text>}
            />
            <Button title="Close" onPress={() => setModalVisible(false)} color="#00E6FF" />
          </View>
        </View>
      </Modal>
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
    fontFamily: 'System',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  button: {
    alignItems: 'center',
    padding: 10,
    borderColor: '#00E6FF',
    borderWidth: 2,
    borderRadius: 15,
    backgroundColor: '#1E1E1E',
    flex: 1,
    marginHorizontal: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'System',
    marginTop: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#2C2C2C',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    color: '#00E6FF',
    marginBottom: 15,
    fontFamily: 'System',
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#1E1E1E',
    borderRadius: 10,
    width: '100%',
  },
  deviceText: {
    color: '#00E6FF',
    fontSize: 18,
    fontFamily: 'System',
  },
  actionButton: {
    padding: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  connectButton: {
    backgroundColor: '#4CAF50', // Green for connect
  },
  disconnectButton: {
    backgroundColor: '#FF4D4D', // Red for disconnect
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  noDevices: {
    color: '#B0BEC5',
    fontSize: 18,
  },
});

export default DeviceConnection;
