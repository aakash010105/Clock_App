import React, { Component } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export default class App extends Component {
  constructor() {
    super();

    this.state = { currentTime: null, currentDay: null };
    this.daysArray = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  }

  getCurrentTime = () => {
    let hour = new Date().getHours();
    let minutes = new Date().getMinutes();
    let seconds = new Date().getSeconds();
    let am_pm = 'PM';

    if (minutes < 10) {
      minutes = '0' + minutes;
    }

    if (seconds < 10) {
      seconds = '0' + seconds;
    }

    if (hour > 12) {
      hour = hour - 12;
    }

    if (hour === 0) {
      hour = 12;
    }

    if (new Date().getHours() < 12) {
      am_pm = 'AM';
    }

    this.setState({ currentTime: hour + ':' + minutes + ':' + seconds + ' ' + am_pm });

    this.daysArray.map((item, key) => {
      if (key === new Date().getDay()) {
        this.setState({ currentDay: item.toUpperCase() });
      }
    });
  };

  componentDidMount() {
    this.getCurrentTime();
    this.timer = setInterval(() => {
      this.getCurrentTime();
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <View style={styles.container}>
        
        <View style={styles.card}>
          
          <Text style={styles.daysText}>{this.state.currentDay}</Text>
          <Text style={styles.timeText}>{this.state.currentTime}</Text>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 20 : 0,
    backgroundColor: '#1E1E1E', // Simple dark background color
  },
  card: {
    paddingVertical: 40,
    paddingHorizontal: 50,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Semi-transparent background for glassmorphism
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)', // Subtle border for glass effect
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 10,
  },
  timeText: {
    fontSize: 70,
    color: '#FFFFFF', // White text color
    fontWeight: 'bold',
    marginTop: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 15,
  },
  daysText: {
    fontSize: 40,
    color: '#00e6ff', // Neon cyan for futuristic feel
    fontWeight: 'bold',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 230, 255, 0.75)',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 15,
  },
});