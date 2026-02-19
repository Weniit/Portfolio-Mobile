import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Animated,
  ScrollView,
  Dimensions,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import AntDesign from 'react-native-vector-icons/AntDesign';

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExpanded2, setIsExpanded2] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const slideAnim2 = useRef(new Animated.Value(0)).current;
  const bg2Opacity = useRef(new Animated.Value(0)).current;
  const bg4Opacity = useRef(new Animated.Value(0)).current;
  const buttonTextColorAnim = useRef(new Animated.Value(0)).current;

  const gotoLanding = () => {
    navigation.navigate("Landing");
  };
  const gotoSettings = () => {
    navigation.navigate("Settings");
  };
  const gotoWorks = () => {
    navigation.navigate("Works")
  };
  const openDrawer = () => {
    navigation.openDrawer();
  }
  const jobLetters = "Mobile Developer".split("");
  const jobColorAnims = useRef(
    jobLetters.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const startAnimation = (anims) => {
      anims.forEach((anim, index) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(index * 150),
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
        ).start();
      });
    };
    startAnimation(jobColorAnims);

    Animated.loop(
      Animated.timing(buttonTextColorAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: false,
      })
    ).start();
  }, []);

  // const toggleSlide = () => {
  //   const toValue = isExpanded ? 0 : -(SCREEN_WIDTH * 0.7);
  //   Animated.spring(slideAnim, {
  //     toValue,
  //     useNativeDriver: true,
  //     tension: 50,
  //     friction: 8,
  //   }).start();
  //   setIsExpanded(!isExpanded);
  // };

  const toggleSlide = () => {
    const toValue = isExpanded ? 0 : -(SCREEN_WIDTH * 0.7);
    const opacityValue = isExpanded ? 0 : 1;
    
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }),
      Animated.timing(bg4Opacity, {
        toValue: opacityValue,
        duration: 300,
        useNativeDriver: true,
      })
    ]).start();
    setIsExpanded(!isExpanded);
  };

  const toggleSlide2 = () => {
    const toValue = isExpanded2 ? 0 : SCREEN_WIDTH * 0.7;
    const opacityValue = isExpanded2 ? 0 : 1;
    
    Animated.parallel([
      Animated.spring(slideAnim2, {
        toValue,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }),
      Animated.timing(bg2Opacity, {
        toValue: opacityValue,
        duration: 300,
        useNativeDriver: true,
      })
    ]).start();
    setIsExpanded2(!isExpanded2);
  };

  const getColor = (anim) =>
    anim.interpolate({
      inputRange: [0, 0.33, 0.66, 1],
      outputRange: [
        "rgb(255,0,0)",
        "rgb(0,255,0)",
        "rgb(0,0,255)",
        "rgb(255,0,0)",
      ],
    });

  const buttonTextColor = buttonTextColorAnim.interpolate({
    inputRange: [0, 0.33, 0.66, 1],
    outputRange: [
      "rgb(255,0,0)",
      "rgb(0,255,0)",
      "rgb(0,0,255)",
      "rgb(255,0,0)",
    ],
  });

  return (
    <View style={styles.container}>
    
      <Animated.Image 
        style={[styles.bg2, { opacity: bg2Opacity }]} 
        source={require('../../assets/ProfileImage/BG2.png')}
      />
      <ScrollView style={{ flex: 1, width: "100%" }}>
        <Image
          style={styles.bgPFP}
          source={require("../../assets/ProfileImage/BG1.png")}
        />
        <Animated.View style={[styles.line1, { opacity: bg4Opacity }]}/>
        <Animated.View style={[styles.line2, { opacity: bg4Opacity }]}/>
        <Animated.View style={[styles.line3, { opacity: bg4Opacity }]}/>
        <View style={styles.header}>
          <TouchableOpacity style={styles.drawerBTN}onPress={openDrawer}>
            <AntDesign name="menu-fold" size={30} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTxt}>Welcome</Text>
        </View>
        <View style={styles.containerContents}>
          <View style={styles.containerContentsLeft}>
            <Text style={styles.shortInfo}>I'm Gwyneth Calo</Text>
            <Text style={styles.shortInfo}>I'm a</Text>
            <Text style={[styles.shortInfo, { fontWeight: "bold" }]}>
              {jobLetters.map((letter, index) =>
                letter === " " ? (
                  " "
                ) : (
                  <Animated.Text
                    key={index}
                    style={{ color: getColor(jobColorAnims[index]) }}
                  >
                    {letter}
                  </Animated.Text>
                )
              )}
            </Text>
          </View>
          <View style={styles.containerContentsRight}>
            <Image
              style={styles.pfpImage}
              source={require("../../assets/ProfileImage/Picsur.jpg")}
            />
          </View>
        </View>
        
        <View style={styles.roundInfo}>
        
          <TouchableOpacity onPress={toggleSlide} activeOpacity={0.8}>
            <Animated.View
              style={[
                styles.roundInfo1,
                {
                  transform: [{ translateX: slideAnim }],
                },
              ]}
            >
              <View style={styles.verticalTextContainer}>
                {"INFO".split("").map((char, index) => (
                  <Text key={index} style={styles.verticalText}>
                    {char}
                  </Text>
                ))}
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoText, {marginLeft: 10}]}>
                  I'm Gwyneth Calo, Started my journey in mobile development at 2022. I use React Native Framework to design and create apps for both Android and IOS
                </Text>
              </View>
            </Animated.View>
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleSlide2} activeOpacity={0.8}>
            <Animated.View
              style={[
                styles.roundInfo2,
                {
                  transform: [{ translateX: slideAnim2 }],
                },
              ]}
            >
              <View style={styles.infoContent}>
                <Text style={[styles.infoText, {marginRight: 10}]}>
                  Currently in my 4th year of Bachelor of Science in Information Technology at Leyte Normal University.
                </Text>
              </View>
              <View style={styles.verticalTextContainer}>
                {"EDUC".split("").map((char, index) => (
                  <Text key={index} style={[styles.verticalText, {marginRight: 15}]}>
                    {char}
                  </Text>
                ))}
              </View>
            </Animated.View>
          </TouchableOpacity>
          
        </View>
        <TouchableOpacity style={styles.seeMyWorkBTN} activeOpacity={0.8} onPress={gotoWorks}>
          <Animated.Text style={[styles.seeMyWorkTXT, { color: buttonTextColor }]}>
            See my Work
          </Animated.Text>
        </TouchableOpacity>
          
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  line1:{
    height: "70%",
    position: "absolute",
    width: "100%",
    top: 0,
    left: 20,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#00000020",
    borderBottomLeftRadius: 100,
  },
  line2:{
    height: "70%",
    position: "absolute",
    width: "100%",
    top: -30,
    left: 50,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#00000020",
    borderBottomLeftRadius: 70,
  },
  line3:{
    height: "70%",
    position: "absolute",
    width: "100%",
    top: -60,
    left: 80,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#00000020",
    borderBottomLeftRadius: 40,
  },
  header: {
    marginTop: "13%",
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 10
  },
  headerTxt: {
    fontSize: 30,
    fontWeight: "bold",
    marginLeft: 10,
  },
  containerContents: {
    flexDirection: "row",
    width: "100%",
    marginTop: "10%",
  },
  containerContentsLeft: {
    width: "50%",
    justifyContent: "center"
  },
  containerContentsRight: {
    marginLeft: "auto",
    width: "50%",
  },
  pfpImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  shortInfo: {
    fontSize: 20,
    marginLeft: 10,
    fontWeight: "bold",
  },
  bgPFP: {
    width: "500",
    height: "500",
    position: "absolute",
    top: -150,
  },
  roundInfo: {
    marginTop: 50,
    height: 450,
    overflow: "hidden",
  },
  roundInfo1: {
    height: 200,
    width: SCREEN_WIDTH * 0.9,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
    flexDirection: "row",
    backgroundColor: "#e2e2e2",
    position: "absolute",
    right: -(SCREEN_WIDTH * 0.7),
  },
  roundInfo2: {
    height: 200,
    width: SCREEN_WIDTH * 0.9,
    borderTopRightRadius: 100,
    borderBottomRightRadius: 100,
    flexDirection: "row",
    backgroundColor: "#d4d4d4",
    position: "absolute",
    left: -(SCREEN_WIDTH * 0.7),
    top: 220,
  },
  verticalTextContainer: {
    width: 60,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 15,
  },
  verticalText: {
    textAlign: "center",
    lineHeight: 20,
    fontSize: 16,
    fontWeight: "bold",
  },
  infoContent: {
    flex: 1,
    marginLeft: 20,
    marginRight: 20,
    justifyContent: "center",
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "justify",
  },
  bg2:{
    width: "500",
    height: "500",
    position: "absolute",
    bottom: 0,
  },
  seeMyWorkBTN:{
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#e2e2e2",
    backgroundColor: '#e2e2e2',
  },
  seeMyWorkTXT:{
    fontSize: 15,
    padding: 5,
    fontWeight: "bold",
  },

});