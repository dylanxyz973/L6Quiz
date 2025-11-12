import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import QuestionCard from "./components/quiz";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

export default function App() {
  const [answers, setAnswers] = useState({
    q1: "",
    q2: "",
    q3: "",
    q4: "",
    q5: "",
  });

  const correctAnswers = {
    q1: "Mario",
    q2: "Pac-Man",
    q3: "Tetris",
    q4: "Sonic the Hedgehog",
    q5: "Fire/Dragon",
  };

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
      {/* Header */}
      <View style={styles.header}>
        <FontAwesome6 name="gamepad" size={40} color="#000" />
        <Text style={styles.title}>Retro Game Quiz</Text>
      </View>

      {/* Questions */}
      <View style={styles.quizContainer}>
        <View style={styles.cardWrapper}>
        <QuestionCard
          question="Which classic video game character is shown below?"
          image={require("./img/mario.jpg")}
          options={["Shy Guy", "Mario", "Luigi", "Donkey Kong"]}
          selectedAnswer={answers.q1}
          onValueChange={(value) => setAnswers({ ...answers, q1: value })}
        />
        <QuestionCard
          question="This character loves eating dots and avoiding ghosts. Identify the game!"
          image={require("./img/pacman.webp")}
          options={["Pac-Man", "Tetris", "Space Invaders", "Pong"]}
          selectedAnswer={answers.q2}
          onValueChange={(value) => setAnswers({ ...answers, q2: value })}
        />
        <QuestionCard
          question="Which puzzle game uses falling blocks that you rotate to clear lines?"
          image={require("./img/tetris.avif")}
          options={["Brick Breaker", "Snake", "Tetris", "Bejeweled"]}
          selectedAnswer={answers.q3}
          onValueChange={(value) => setAnswers({ ...answers, q3: value })}
        />
        <QuestionCard
          question="This speedy blue hero collects golden rings. Who is he?"
          image={require("./img/sonic.webp")}
          options={["Mario", "Sonic the Hedgehog", "Crash Bandicoot", "Mega Man"]}
          selectedAnswer={answers.q4}
          onValueChange={(value) => setAnswers({ ...answers, q4: value })}
        />
        <QuestionCard
          question="What type is this pokemon?"
          image={require("./img/mega.png")}
          options={["Ghost/Flying", "Flying/Dragon", "Fire/Flying", "Fire/Dragon"]}
          selectedAnswer={answers.q5}
          onValueChange={(value) => setAnswers({ ...answers, q5: value })}
        />
        </View>
      </View>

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
    backgroundColor: "#FFF9C4", // soft yellow
    alignItems: "center",
    paddingVertical: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFD700", // bright golden yellow
    width: "90%",
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000", // black text
    marginLeft: 10,
    textShadowColor: "rgba(255, 255, 255, 0.6)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  quizContainer: {
    width: "90%",
    gap: 20,
  },
  button: {
    backgroundColor: "#000", // black button
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 15,
    marginTop: 30,
    shadowColor: "#000",
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: "#FFD700", // yellow text
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});


