import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image
} from "react-native";
import AntDesign from 'react-native-vector-icons/AntDesign'

export default function Works({ navigation }) {
  const openDrawer = () => {
    navigation.openDrawer();
  }
  return (
    <View style={styles.container}>
    <Image style={styles.bg1} source={require('../../assets/BG3.png')}/>
      <View style={styles.line1} />
      <View style={styles.line2} />
      <View style={styles.line3} />
      <View style={styles.line4} />
      <ScrollView style={{ flex: 1, width: "100%" }}>
        <View style={styles.header}>
        <TouchableOpacity style={styles.drawerBTN}onPress={openDrawer}>
                    <AntDesign name="menu-fold" size={30} color="#000" />
                  </TouchableOpacity>
          <Text style={styles.headerTxt}>My Creations</Text>
        </View>
        <View style={styles.description}>
            <Text style={styles.descriptionText}>
                Here are some of my works and creations that I have made over time. I hope you like them! Some creations have huge jump in quality since I have improved a lot since I first started creating.
            </Text>
        </View>
        <View style={styles.postContainer}>
            <View style={styles.postHeader}>
                <Text style={[styles.postTextHeader, {fontSize: 20}]}>Title</Text>
                <Text style={styles.postTextHeader}>Date Created</Text>
            </View>
            <Text style={[styles.postTextHeader, {marginBottom: 10, textAlign: "justify"}]}>Minsan lang naman ako mag kaganito, minsan lang naman muling bubuo kayat sabihin mo na sabihin mo na giliw ko</Text>
            <ScrollView horizontal={true}>
                <View style={styles.imageDisplay}>
                    <Image style={styles.imageStyling} source={require('../../assets/placeholderImage.png')}/>
                    <Image style={styles.imageStyling} source={require('../../assets/placeholderImage.png')}/>
                    <Image style={styles.imageStyling} source={require('../../assets/placeholderImage.png')}/>
                </View>
            </ScrollView>
        </View>
        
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
  description: {
    marginTop: 30,
    marginBottom: 10,

  },
  descriptionText:{
    fontSize: 15,
    marginHorizontal: 10,
    textAlign: "justify"
  },
  imageDisplay:{
    flexDirection: "row",
    marginHorizontal: 10
  },
  imageStyling: {
    width: 200,
    height: 300,
    margin: 10,
    borderRadius: 10
  },
  postTextHeader:{
    marginHorizontal: 20,
  },    
  postContainer: {
    width: "95%",
    alignSelf: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    marginTop: "5%"
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 20,
    alignItems: "center"
    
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
  line1: {
    width: "110%",
    position: "absolute",
    borderWidth: 2,
    bottom: 0,
    right: 0,
    height: "50%",
    borderTopLeftRadius: 500,
    opacity: 0.2,
    borderColor: "blue",
  },
  bg1:{
    position: "absolute",
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  line2: {
    width: "110%",
    position: "absolute",
    borderWidth: 2,
    bottom: -30,
    right: -30,
    height: "50%",
    borderTopLeftRadius: 500,
    opacity: 0.2,
    borderColor: "pink",
  },
  line3: {
    width: "110%",
    position: "absolute",
    borderWidth: 2,
    bottom: -60,
    right: -60,
    height: "50%",
    borderTopLeftRadius: 500,
    opacity: 0.2,
    borderColor: "red",
  },
  line4: {
    width: "110%",
    position: "absolute",
    borderWidth: 2,
    bottom: -90,
    right: -90,
    height: "50%",
    borderTopLeftRadius: 500,
    opacity: 0.2,
    borderColor: "green",
  },
});
