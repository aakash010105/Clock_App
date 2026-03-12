import { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function Stopwatch() {
    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef(null);

    useEffect(() => {
        if (isRunning) {
            const intervalId = setInterval(() => {
                setElapsedTime(prevTime => prevTime + 1);
            }, 1000);
            intervalIdRef.current = intervalId;
        } else if (!isRunning && intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
        }
        return () => clearInterval(intervalIdRef.current);
    }, [isRunning]);

    function start() {
        setIsRunning(true);
    }

    function stop() {
        setIsRunning(false);
    }

    function reset() {
        setIsRunning(false);
        setElapsedTime(0);
    }

    function formatTime() {
        const hours = Math.floor(elapsedTime / 3600);
        const minutes = Math.floor((elapsedTime % 3600) / 60);
        const seconds = elapsedTime % 60;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    return (
        <View style={styles.container}>
            <View style={styles.displayContainer}>
                <Text style={styles.display}>
                    {formatTime()}
                </Text>
            </View>
            <View style={styles.controls}>
                <TouchableOpacity onPress={start} style={styles.iconButton}>
                    <Icon name="play-arrow" size={28} color="#00E6FF" />
                </TouchableOpacity>
                <TouchableOpacity onPress={stop} style={styles.iconButton}>
                    <Icon name="stop" size={28} color="#FF3B3B" />
                </TouchableOpacity>
                <TouchableOpacity onPress={reset} style={styles.iconButton}>
                    <Icon name="refresh" size={28} color="#00E6FF" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#121212', // Dark background for contrast
    },
    displayContainer: {
        backgroundColor: '#1F1F1F', // Slightly lighter background for the display
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 5,
    },
    display: {
        fontSize: 48,
        color: '#00E5FF', // Neon cyan color for text
        fontFamily: 'Arial', // Futuristic font (ensure it's available or replace with another)
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '80%',
        marginTop: 20,
    },
    iconButton: {
        backgroundColor: '#282828', // Dark button background
        borderRadius: 20,
        padding: 10,
        width: 80, // Adjusted for better fit
        height: 80, // Square buttons for a consistent look
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
});

export default Stopwatch;
