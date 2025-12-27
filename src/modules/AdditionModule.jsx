import React, { useMemo, useState } from "react";
import QuestionCard from "../components/QuestionCard";
import AnswerButtons from "../components/AnswerButtons";
import Feedback from "../components/Feedback";
import {
  additionLayers,
  buildAnswerChoices,
  getLayerForProgress,
} from "../utils/questions";

export default function AdditionModule({
  settings,
  onDone,
  onProgress,
  onCorrect,
  progress,
}) {
  const { layerIndex: initialLayerIndex, questionIndex: initialQuestionIndex } =
    useMemo(
      () => getLayerForProgress(progress.addition, additionLayers),
      [progress.addition]
    );
  const [layerIndex, setLayerIndex] = useState(initialLayerIndex);
  const [index, setIndex] = useState(initialQuestionIndex);
  const [feedback, setFeedback] = useState("");
  const [showLayerComplete, setShowLayerComplete] = useState(false);

  const layer = additionLayers[layerIndex] || additionLayers[0];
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
      setFeedback("Great adding!");
      onCorrect();
    } else {
      setFeedback("So close - try again.");
      return;
    }
    onProgress("addition");
    setTimeout(() => {
      setFeedback("");
      const next = index + 1;
      if (next >= layer.length) {
        if (layerIndex < additionLayers.length - 1) {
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
      Math.min(current + 1, additionLayers.length - 1)
    );
    setIndex(0);
  }

  if (showLayerComplete) {
    return (
      <div className="screen">
        <QuestionCard title={`Layer ${layerIndex + 1} complete!`}>
          <p>Great adding. Next layer has bigger sums.</p>
        </QuestionCard>
        <button className="big-button" onClick={handleNextLayer}>
          Start next layer
        </button>
      </div>
    );
  }

  return (
    <div className="screen">
      <QuestionCard title="Add the apples">
        <div className="row">
          {Array.from({ length: question.left }).map((_, i) => (
            <div key={`l-${i}`} className="apple" />
          ))}
          <span className="plus">+</span>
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
