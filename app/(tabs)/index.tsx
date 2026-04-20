import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const QUESTIONS = [
  {
    q: "¿Cuál es el lenguaje de programación usado por React Native?",
    options: ["Java", "Swift", "JavaScript", "Kotlin"],
    answer: 2,
  },
  {
    q: "¿Qué hook se usa para manejar estado en componentes funcionales?",
    options: ["useEffect", "useState", "useMemo", "useRef"],
    answer: 1,
  },
  {
    q: "¿Qué componente se usa para listas performantes?",
    options: ["ListView", "ScrollView", "FlatList", "Image"],
    answer: 2,
  },
];

export default function App() {

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[idx];

  const choose = (i) => {
    if (answered) return;

    setSelected(i);
    setAnswered(true);

    if (i === current.answer) {
      setScore(s => s + 10);
    }
  };

  const next = () => {
    if (!answered) return;

    if (idx + 1 < QUESTIONS.length) {
      setIdx(i => i + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setIdx(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setFinished(false);
  };

  const getMessage = () => {
    const max = QUESTIONS.length * 10;
    if (score === max) return "🔥 ¡Perfecto!";
    if (score >= max / 2) return "👏 Buen trabajo";
    return "📚 Sigue practicando";
  };

  if (finished) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>🎉 Trivia Terminada</Text>
        <Text style={styles.score}>{score} pts</Text>
        <Text style={styles.message}>{getMessage()}</Text>

        <TouchableOpacity style={styles.btn} onPress={reset}>
          <Text style={styles.btnText}>Jugar otra vez</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const progress = ((idx + 1) / QUESTIONS.length) * 100;

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>🎮 Mini Trivia</Text>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <Text style={styles.progressText}>
        Pregunta {idx + 1} de {QUESTIONS.length}
      </Text>

      <View style={styles.card}>
        <Text style={styles.question}>{current.q}</Text>

        {current.options.map((opt, i) => {

          let bgColor = '#111827';

          if (answered) {
            if (i === current.answer) bgColor = '#22c55e'; // correcto
            else if (i === selected) bgColor = '#ef4444'; // incorrecto
          } else if (i === selected) {
            bgColor = '#334155';
          }

          return (
            <TouchableOpacity
              key={i}
              style={[styles.option, { backgroundColor: bgColor }]}
              onPress={() => choose(i)}
            >
              <Text style={styles.optionText}>{opt}</Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={[styles.btn, !answered && styles.btnDisabled]}
          onPress={next}
          disabled={!answered}
        >
          <Text style={styles.btnText}>
            {idx + 1 === QUESTIONS.length ? "Finalizar" : "Siguiente"}
          </Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0f172a',
    justifyContent: 'center'
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 10
  },

  progressBar: {
    height: 10,
    backgroundColor: '#1e293b',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#22d3ee'
  },

  progressText: {
    color: '#cbd5e1',
    textAlign: 'center',
    marginBottom: 15
  },

  card: {
    backgroundColor: '#0b1220',
    padding: 16,
    borderRadius: 16,
    gap: 12
  },

  question: {
    color: '#e2e8f0',
    fontSize: 18,
    fontWeight: '700'
  },

  option: {
    padding: 12,
    borderRadius: 12
  },

  optionText: {
    color: 'white'
  },

  btn: {
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10
  },

  btnDisabled: {
    opacity: 0.5
  },

  btnText: {
    color: 'white',
    fontWeight: '800'
  },

  score: {
    fontSize: 28,
    color: '#22d3ee',
    textAlign: 'center',
    marginBottom: 10
  },

  message: {
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 18
  }

});