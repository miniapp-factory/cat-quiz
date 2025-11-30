"use client";

import { useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Question {
  text: string;
  options: string[];
  correctIndex: number;
}

const questions: Question[] = [
  {
    text: "What is the average lifespan of a domestic cat?",
    options: ["1-2 years", "3-5 years", "12-18 years", "20+ years"],
    correctIndex: 2,
  },
  {
    text: "Which sense is most developed in cats?",
    options: ["Sight", "Hearing", "Taste", "Smell"],
    correctIndex: 1,
  },
  {
    text: "What is a group of kittens called?",
    options: ["Pride", "Clowder", "Litter", "Pack"],
    correctIndex: 2,
  },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (index: number) => {
    if (index === questions[current].correctIndex) {
      setScore(score + 1);
    }
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <h2 className="text-xl font-semibold">Quiz Complete!</h2>
        </CardHeader>
        <CardContent>
          <p>
            You scored {score} out of {questions.length}.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={restart}>Restart Quiz</Button>
        </CardFooter>
      </Card>
    );
  }

  const q = questions[current];

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <h2 className="text-xl font-semibold">Question {current + 1}</h2>
      </CardHeader>
      <CardContent>
        <p className="mb-4">{q.text}</p>
        {q.options.map((opt, idx) => (
          <Button
            key={idx}
            variant="outline"
            className="w-full mb-2"
            onClick={() => handleAnswer(idx)}
          >
            {opt}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
