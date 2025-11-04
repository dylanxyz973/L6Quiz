import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

const QuestionCard = ({ question, image, options, selectedAnswer, onValueChange }) => {
  return (
    <View style={styles.card}>
      {image && <Image source={image} style={styles.image} />}
      <Text style={styles.question}>{question}</Text>

      <Picker
        selectedValue={selectedAnswer}
        style={styles.picker}
        onValueChange={onValueChange}
      >
        <Picker.Item label="-- Select an answer --" value="" />
        {options.map((opt, index) => (
          <Picker.Item key={index} label={opt} value={opt} />
        ))}
      </Picker>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#E3F2FD",
    borderRadius: 15,
    padding: 20,
    marginVertical: 15,
    width: "90%",
    alignSelf: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  question: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    color: "#0D47A1",
    marginBottom: 10,
  },
  picker: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
  },
});

export default QuestionCard;
