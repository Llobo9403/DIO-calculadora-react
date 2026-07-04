import { Container, Content, Row } from "./styles";
import { InputComponent } from "./components/input";
import { ButtonComponent } from "./components/button";
import { useState } from "react";

const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleOnClear = () => {
    setCurrentNumber('0')
    setFirstNumber('0')
    setOperation('')
  };

  const handleAddNumber = (num) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${num}`)
  }

  const handleSumNumbers = () => {

    if(firstNumber === '0'){
        setFirstNumber(String(currentNumber));
        setCurrentNumber('0')
        setOperation('+')
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum))
      setOperation('')
    }
  }

  const handleMinusNumbers = () => {
    if(firstNumber === '0'){
        setFirstNumber(String(currentNumber));
        setCurrentNumber('0')
        setOperation('-')
    }else {
      const sum = Number(firstNumber) - Number(currentNumber);
      setCurrentNumber(String(sum))
      setOperation('')
    }
  }

  const handleMultiplyNumbers = () => {
    if(firstNumber === '0'){
        setFirstNumber(String(currentNumber));
        setCurrentNumber('0')
        setOperation('*')
    }else {
      const sum = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(String(sum))
      setOperation('')
    }
  }

  const handleDivideNumbers = () => {
    if(firstNumber === '0'){
        setFirstNumber(String(currentNumber));
        setCurrentNumber('0')
        setOperation('/')
    }else {
      const sum = Number(firstNumber) / Number(currentNumber);
      setCurrentNumber(String(sum))
      setOperation('')
    }
  }

  const handleEquals = () => {
    if(firstNumber !== '0' && operation !== '' && currentNumber !== '0'){
        switch(operation){
          case '+':
            handleSumNumbers();
            break;
          case '-':
            handleMinusNumbers();
            break;
          case '*':
            handleMultiplyNumbers();
            break;
          case '/':
            handleDivideNumbers();
            break;
          default: 
            break;
        }
    }

  }

  return (
    <Container>
      <Content>
        <InputComponent value={currentNumber}/>
        <Row>
          <ButtonComponent label="X"/>
          <ButtonComponent label="X"/>
          <ButtonComponent label="c" onClick={handleOnClear}/>
          <ButtonComponent label="/" onClick={handleDivideNumbers}/>
        </Row>
        <Row>
          <ButtonComponent label="7" onClick={() => handleAddNumber('7')}/>
          <ButtonComponent label="8" onClick={() => handleAddNumber('8')}/>
          <ButtonComponent label="9" onClick={() => handleAddNumber('9')}/>
          <ButtonComponent label="*" onClick={handleMultiplyNumbers}/>
        </Row>
        <Row>
          <ButtonComponent label="4" onClick={() => handleAddNumber('4')}/>
          <ButtonComponent label="5" onClick={() => handleAddNumber('5')}/>
          <ButtonComponent label="6" onClick={() => handleAddNumber('6')}/>
          <ButtonComponent label="-" onClick={handleMinusNumbers}/>
        </Row>
        <Row>
          <ButtonComponent label="1" onClick={() => handleAddNumber('1')}/>
          <ButtonComponent label="2" onClick={() => handleAddNumber('2')}/>
          <ButtonComponent label="3" onClick={() => handleAddNumber('3')}/>
          <ButtonComponent label="+" onClick={handleSumNumbers}/>
        </Row>
        <Row>
          <ButtonComponent label="X"/>
          <ButtonComponent label="0" onClick={() => handleAddNumber('0')}/>
          <ButtonComponent label="." onClick={() => handleAddNumber('.')}/>
          <ButtonComponent label="=" onClick={handleEquals}/>
        </Row>
      </Content>
    </Container>
  );
}
export default App;
