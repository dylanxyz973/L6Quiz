import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import QuestionCard from "./components/quiz";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

export default function App() {
  // State for selected answers
  const [answers, setAnswers] = useState({
    q1: "",
    q2: "",
    q3: "",
    q4: "",
    q5: "",
  });

  // Correct answers
  const correctAnswers = {
    q1: "Mario",
    q2: "Pac-Man",
    q3: "Tetris",
    q4: "Sonic the Hedgehog",
    q5: "Fire/Dragon",
  };

  // Handle Submit
  const handleSubmit = () => {
    let score = 0;
    const total = Object.keys(correctAnswers).length;

    Object.keys(correctAnswers).forEach((key) => {
      if (answers[key] === correctAnswers[key]) score++;
    });

    const percentage = (score / total) * 100;

    let message = "";
    if (percentage === 100) message = "🏆 Perfect! You're a gaming legend!";
    else if (percentage >= 80) message = "🔥 Excellent work, gamer!";
    else if (percentage >= 60) message = "👍 Not bad! You know some classics.";
    else message = "😅 You can do better next time.";

    Alert.alert("Quiz Result", `${score}/${total} correct\n${message}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* App Title */}
      <View style={styles.header}>
        <FontAwesome6 name="gamepad" size={30} color="#FF6F00" />
        <Text style={styles.title}>Retro Game Quiz</Text>
      </View>

      {/* Q1 */}
      <QuestionCard
        question="Which classic video game character is shown below?"
        image={require("./img/mario.jpg")}
        options={["Shy Guy", "Mario", "Luigi", "Donkey Kong"]}
        selectedAnswer={answers.q1}
        onValueChange={(value) => setAnswers({ ...answers, q1: value })}
      />

      {/* Q2 */}
      <QuestionCard
        question="This character loves eating dots and avoiding ghosts. Identify the game!"
        image={require("./img/pacman.webp")}
        options={["Pac-Man", "Tetris", "Space Invaders", "Pong"]}
        selectedAnswer={answers.q2}
        onValueChange={(value) => setAnswers({ ...answers, q2: value })}
      />

      {/* Q3 */}
      <QuestionCard
        question="Which puzzle game uses falling blocks that you rotate to clear lines?"
        image={require("./img/tetris.avif")}
        options={["Brick Breaker", "Snake", "Tetris", "Bejeweled"]}
        selectedAnswer={answers.q3}
        onValueChange={(value) => setAnswers({ ...answers, q3: value })}
      />

      {/* Q4 */}
      <QuestionCard
        question="This speedy blue hero collects golden rings. Who is he?"
        image={require("./img/sonic.webp")}
        options={["Mario", "Sonic the Hedgehog", "Crash Bandicoot", "Mega Man"]}
        selectedAnswer={answers.q4}
        onValueChange={(value) => setAnswers({ ...answers, q4: value })}
      />

      {/* Q5 */}
      <QuestionCard
        question="What type is this pokemon?"
        image={require("./img/mega.png")}
        options={["Ghost/Flying", "Flying/Dragon", "Fire/Flying", "Fire/Dragon"]}
        selectedAnswer={answers.q5}
        onValueChange={(value) => setAnswers({ ...answers, q5: value })}
      />

      {/* Submit Button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit Answers</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFF8E1",
    alignItems: "center",
    paddingBottom: 50,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#E65100",
    marginLeft: 10,
  },
  button: {
    backgroundColor: "#FF9800",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 25,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
