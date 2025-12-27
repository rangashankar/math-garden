import React, { useMemo, useState } from "react";
import QuestionCard from "../components/QuestionCard";
import AnswerButtons from "../components/AnswerButtons";
import Feedback from "../components/Feedback";
import {
  buildAnswerChoices,
  getLayerForProgress,
  subtractionLayers,
} from "../utils/questions";

export default function SubtractionModule({
  settings,
  onDone,
  onProgress,
  onCorrect,
  progress,
}) {
  const { layerIndex: initialLayerIndex, questionIndex: initialQuestionIndex } =
    useMemo(
      () => getLayerForProgress(progress.subtraction, subtractionLayers),
      [progress.subtraction]
    );
  const [layerIndex, setLayerIndex] = useState(initialLayerIndex);
  const [index, setIndex] = useState(initialQuestionIndex);
  const [feedback, setFeedback] = useState("");
  const [showLayerComplete, setShowLayerComplete] = useState(false);

  const layer = subtractionLayers[layerIndex] || subtractionLayers[0];
  const question = layer[index];
  const answers = useMemo(() => {
    const targetCount = Math.min(4 + layerIndex, 6);
    return buildAnswerChoices(
      question.correct,
      0,
      20,
      targetCount,
      settings.easyMode
    );
  }, [question, settings.easyMode, layerIndex]);

  function handleAnswer(value) {
    if (value === question.correct) {
      setFeedback("Great subtracting!");
      onCorrect();
    } else {
      setFeedback("So close - try again.");
      return;
    }
    onProgress("subtraction");
    setTimeout(() => {
      setFeedback("");
      const next = index + 1;
      if (next >= layer.length) {
        if (layerIndex < subtractionLayers.length - 1) {
          setShowLayerComplete(true);
        } else {
          onDone();
        }
      } else {
        setIndex(next);
      }
    }, 700);
  }

  function handleNextLayer() {
    setShowLayerComplete(false);
    setLayerIndex((current) =>
      Math.min(current + 1, subtractionLayers.length - 1)
    );
    setIndex(0);
  }

  if (showLayerComplete) {
    return (
      <div className="screen">
        <QuestionCard title={`Layer ${layerIndex + 1} complete!`}>
          <p>Nice work. Next layer has bigger numbers.</p>
        </QuestionCard>
        <button className="big-button" onClick={handleNextLayer}>
          Start next layer
        </button>
      </div>
    );
  }

  return (
    <div className="screen">
      <QuestionCard title="Subtract the apples">
        <div className="row">
          {Array.from({ length: question.left }).map((_, i) => (
            <div key={`l-${i}`} className="apple" />
          ))}
          <span className="plus">-</span>
          {Array.from({ length: question.right }).map((_, i) => (
            <div key={`r-${i}`} className="apple" />
          ))}
        </div>
      </QuestionCard>

      <AnswerButtons answers={answers} onSelect={handleAnswer} />
      <Feedback message={feedback} />
    </div>
  );
}
