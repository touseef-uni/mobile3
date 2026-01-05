import { View, StyleSheet } from "react-native";
// import Landing from "../Screens/Landing.js";
import Signup from "@/Screens/Signup.js";


export default function Index() {
  return (
    <View style={styles.container}>
      {/* <Landing /> */}
      <Signup />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: "#fff", 
  },
});