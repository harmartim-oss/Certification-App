/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../../hooks/useQuiz';
import '../../styles/DragDropQuestion.css';

interface DragDropQuestionProps {
  question: QuizQuestion;
  questionId: string;
  questionNumber: number;
  onAnswerChange: (questionId: string, answer: string) => void;
  showResult: boolean;
  userAnswer: string;
}

const DragDropQuestion: React.FC<DragDropQuestionProps> = ({
  question,
  questionId,
  questionNumber,
  onAnswerChange,
  showResult,
  userAnswer,
}) => {
  const [items, setItems] = useState(question.dragItems || []);
  const [zones, setZones] = useState(question.dropZones || []);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, zoneId: string) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain');
    const newItems = items.map(item =>
      item.id === itemId ? { ...item, currentZone: zoneId } : item
    );
    setItems(newItems);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  useEffect(() => {
    const answer = JSON.stringify(items.map(item => ({ id: item.id, zone: item.currentZone })));
    onAnswerChange(questionId, answer);
  }, [items]);

  return (
    <div className="drag-drop-question">
      <p className="question-text">{questionNumber}. {question.question}</p>
      <div className="drag-drop-container">
        <div className="drop-zones">
          {zones.map(zone => (
            <div
              key={zone.id}
              className="drop-zone"
              onDrop={(e) => handleDrop(e, zone.id)}
              onDragOver={handleDragOver}
            >
              <h3>{zone.label}</h3>
              {items.filter(item => item.currentZone === zone.id).map(item => (
                <div key={item.id} className="drag-item dropped">
                  {item.content}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="drag-items">
          {items.filter(item => !item.currentZone).map(item => (
            <div
              key={item.id}
              className="drag-item"
              draggable
              onDragStart={(e) => handleDragStart(e, item.id)}
            >
              {item.content}
            </div>
          ))}
        </div>
      </div>
      {showResult && (
        <div className="explanation">
          <p>{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default DragDropQuestion;
