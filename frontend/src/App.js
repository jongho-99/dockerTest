import React, { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const calculateLocal = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 'Error';
      default: return b;
    }
  };

  const inputDigit = (digit) => {
    if (waitingForSecondOperand) {
      setDisplay(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplay('0.');
      setWaitingForSecondOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearDisplay = () => {
    setDisplay('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (operator && !waitingForSecondOperand) {
      const result = calculateLocal(firstOperand, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(result);
    } else {
      setFirstOperand(inputValue);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const calculateResult = async () => {
    if (operator === null || firstOperand === null) return;

    const inputValue = parseFloat(display);
    const result = calculateLocal(firstOperand, inputValue, operator);

    setDisplay(String(result));

    try {
      await fetch('/api/calculator/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          num1: firstOperand,
          num2: inputValue,
          operator: operator
        })
      });
    } catch (error) {
      // API 실패해도 로컬 결과는 이미 표시됨
    }

    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handleKeyPress = (key) => {
    if (key >= '0' && key <= '9') {
      inputDigit(key);
    } else if (key === '.') {
      inputDecimal();
    } else if (['+', '-', '*', '/'].includes(key)) {
      performOperation(key);
    } else if (key === '=') {
      calculateResult();
    } else if (key === 'C') {
      clearDisplay();
    }
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <button className="clear" onClick={() => handleKeyPress('C')}>C</button>
        <button className="operator" onClick={() => handleKeyPress('/')}>/</button>
        <button className="operator" onClick={() => handleKeyPress('*')}>*</button>
        <button className="operator" onClick={() => handleKeyPress('-')}>-</button>
        
        <button className="digit" onClick={() => handleKeyPress('7')}>7</button>
        <button className="digit" onClick={() => handleKeyPress('8')}>8</button>
        <button className="digit" onClick={() => handleKeyPress('9')}>9</button>
        <button className="operator" onClick={() => handleKeyPress('+')}>+</button>
        
        <button className="digit" onClick={() => handleKeyPress('4')}>4</button>
        <button className="digit" onClick={() => handleKeyPress('5')}>5</button>
        <button className="digit" onClick={() => handleKeyPress('6')}>6</button>
        <button className="equals" onClick={() => handleKeyPress('=')}>=</button>
        
        <button className="digit" onClick={() => handleKeyPress('1')}>1</button>
        <button className="digit" onClick={() => handleKeyPress('2')}>2</button>
        <button className="digit" onClick={() => handleKeyPress('3')}>3</button>
        <button className="digit zero" onClick={() => handleKeyPress('0')}>0</button>
        <button className="digit" onClick={() => handleKeyPress('.')}>.</button>
      </div>
    </div>
  );
}

export default App;
