import React from "react";
import { View, Text, Image, StyleSheet, Platform } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { LinearGradient } from "expo-linear-gradient";

const QuestionCard = ({ question, image, options, selectedAnswer, onValueChange }) => {
  return (
    <LinearGradient
      colors={["#e3f2fd", "#ffffff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.questionText}>{question}</Text>

      {image && (
        <Image source={image} style={styles.image} resizeMode="contain" />
      )}

      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={selectedAnswer}
          onValueChange={onValueChange}
          style={styles.picker}
          dropdownIconColor="#444"
        >
          <Picker.Item label="Select your answer..." value="" />
          {options.map((option, index) => (
            <Picker.Item key={index} label={option} value={option} />
          ))}
        </Picker>
      </View>
    </LinearGradient>
  );
};

export default QuestionCard;

const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: 18,
    marginVertical: 14,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 7,
    borderRadius: 22,
  },
  card: {
    borderRadius: 20,
    marginHorizontal: 18,
    marginVertical: 14,
    paddingVertical: 20,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    alignItems: "center",
    borderWidth: 1.4,
    borderColor: "#90b4f5",
    backgroundColor: "#ffffff",
    shadowColor: "#ffffff",
    shadowOpacity: 0.8,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: -2 },
  },
  questionText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e3a8a",
    marginBottom: 12,
    textAlign: "center",
    includeFontPadding: false,
    paddingVertical: 4,
    lineHeight: 26,
  },
  image: {
    width: "100%",
    height: 190,
    borderRadius: 14,
    marginBottom: 14,
  },
  pickerWrapper: {
    width: "100%",
    borderWidth: 1.2,
    borderColor: "#90caf9",
    borderRadius: 10,
    backgroundColor: "#f8fbff",
    paddingVertical: Platform.OS === "android" ? 6 : 8,
    marginBottom: -2,
    justifyContent: "center",
    overflow: "hidden",
  },
  picker: {
    width: "100%",
    height: 55,
    color: "#1e40af",
    lineHeight: 24,
    textAlignVertical: "center",
    fontWeight: "500",
  },
});


