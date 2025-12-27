import React, { useMemo, useState } from "react";
import QuestionCard from "../components/QuestionCard";
import AnswerButtons from "../components/AnswerButtons";
import Feedback from "../components/Feedback";
import {
  buildAnswerChoices,
  countingLayers,
  getLayerForProgress,
} from "../utils/questions";

export default function CountingModule({
  settings,
  onDone,
  onProgress,
  onCorrect,
  progress,
}) {
  const { layerIndex: initialLayerIndex, questionIndex: initialQuestionIndex } =
    useMemo(
      () => getLayerForProgress(progress.counting, countingLayers),
      [progress.counting]
    );
  const [layerIndex, setLayerIndex] = useState(initialLayerIndex);
  const [index, setIndex] = useState(initialQuestionIndex);
  const [feedback, setFeedback] = useState("");
  const [showLayerComplete, setShowLayerComplete] = useState(false);

  const layer = countingLayers[layerIndex] || countingLayers[0];
  const question = layer[index];
  const answers = useMemo(() => {
    const targetCount = Math.min(4 + layerIndex, 6);
    return buildAnswerChoices(
      question.correct,
      1,
      25,
      targetCount,
      settings.easyMode
    );
  }, [question, settings.easyMode, layerIndex]);

  function handleAnswer(value) {
    if (value === question.correct) {
      setFeedback("Nice counting!");
      onCorrect();
    } else {
      // Gentle feedback with a neutral tone.
      setFeedback("Almost there - try again.");
      return;
    }
    onProgress("counting");
    setTimeout(() => {
      setFeedback("");
      const next = index + 1;
      if (next >= layer.length) {
        if (layerIndex < countingLayers.length - 1) {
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
      Math.min(current + 1, countingLayers.length - 1)
    );
    setIndex(0);
  }

  if (showLayerComplete) {
    return (
      <div className="screen">
        <QuestionCard title={`Layer ${layerIndex + 1} complete!`}>
          <p>Nice work. Ready for bigger numbers?</p>
        </QuestionCard>
        <button className="big-button" onClick={handleNextLayer}>
          Start next layer
        </button>
      </div>
    );
  }

  return (
    <div className="screen">
      <QuestionCard title="Count the circles">
        <div className="row">
          {Array.from({ length: question.count }).map((_, i) => (
            <div key={i} className="circle" />
          ))}
        </div>
      </QuestionCard>

      <AnswerButtons answers={answers} onSelect={handleAnswer} />
      <Feedback message={feedback} />
    </div>
  );
}
