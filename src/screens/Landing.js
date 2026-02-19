import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Animated } from 'react-native';
import React, {useRef, useEffect} from 'react';

export default function Landing({navigation}) {
    //[1]
    const goToHomeScreen = () => {
        navigation.navigate('Home');
    }
    //[2]
    // const goToHomeScreen = () => {
    //     navigation.navigate('Main');
    // }
    const letters = "Welcome".split("");

    const colorAnims = useRef(
      letters.map(() => new Animated.Value(0))
    ).current;
  
    useEffect(() => {
      const animations = colorAnims.map((anim, index) =>
        Animated.loop(
          Animated.sequence([
            Animated.delay(index * 200), // stagger each letter
            Animated.timing(anim, {
              toValue: 1,
              duration: 3000,
              useNativeDriver: false,
            }),
            Animated.timing(anim, {
              toValue: 0,
              duration: 3000,
              useNativeDriver: false,
            }),
          ])
        )
      );
  
      animations.forEach(animation => animation.start());
    }, []);
    const getColor = (anim) =>
      anim.interpolate({
        inputRange: [0, 0.33, 0.66, 1],
        outputRange: [
          'rgb(255,0,0)',
          'rgb(0,255,0)',
          'rgb(0,0,255)',
          'rgb(255,0,0)',
        ],
      });
  
  
  return (
    <View style={styles.container}>
      <View style={styles.welcomeScreen}>
        <Text style={styles.welcomeTxt}>Hello,</Text>

        <View style={{ flexDirection: 'row' }}>
          {letters.map((letter, index) => (
            <Animated.Text
              key={index}
              style={[
                styles.welcomeTxt,
                { color: getColor(colorAnims[index]) },
              ]}
            >
              {letter}
            </Animated.Text>
          ))}
        </View>
        
      </View>
      <TouchableOpacity style={styles.startBTN} onPress={goToHomeScreen}>
          <Text style={styles.startTxt}>Get Started</Text>
        </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeScreen:{
    width: "80%",
    
  },
  welcomeTxt:{
    fontSize: 60,
    fontWeight: 'bold',
  },
  startBTN:{
    position: "absolute",
    bottom: 200,

  },
  startTxt:{
    fontSize: 15,
    padding: 5

  }
});
