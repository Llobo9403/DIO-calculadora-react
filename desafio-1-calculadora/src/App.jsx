import { Container, Content, Row } from "./styles";
import { InputComponent } from "./components/input";
import { ButtonComponent } from "./components/button"
import { useState } from "react";

const App = () =>  {
  const [currentNumber, setCurrentNumber] = useState(`0`);
  const handleAddNumber = (number) => {
    setCurrentNumber(prev => `${number}${prev}`);
  }

  return (
    <Container>
      <Content>
        <InputComponent value={currentNumber} />
        <Row>
          <ButtonComponent label="7" onClick={() => handleAddNumber('7')} />
          <ButtonComponent label="8" onClick={() => handleAddNumber('8')} />
          <ButtonComponent label="9" onClick={() => handleAddNumber('9')} />
          <ButtonComponent label="*" onClick={() => handleAddNumber('*')} />
        </Row>
        <Row>
          <ButtonComponent label="4" onClick={() => handleAddNumber('4')} />
          <ButtonComponent label="5" onClick={() => handleAddNumber('5')} />
          <ButtonComponent label="6" onClick={() => handleAddNumber('6')} />
          <ButtonComponent label="-" onClick={() => handleAddNumber('-')} />
        </Row>
        <Row>
          <ButtonComponent label="1" onClick={() => handleAddNumber('1')} />
          <ButtonComponent label="2" onClick={() => handleAddNumber('2')} />
          <ButtonComponent label="3" onClick={() => handleAddNumber('3')} />
          <ButtonComponent label="+" onClick={() => handleAddNumber('+')} />
        </Row>
        <Row>
          <ButtonComponent label="." onClick={() => handleAddNumber('.')} />
          <ButtonComponent label="0" onClick={() => handleAddNumber('0')} />
          <ButtonComponent label="/" onClick={() => handleAddNumber('/')} />
          <ButtonComponent label="=" onClick={() => handleAddNumber('=')} />
        </Row>
      </Content>
    </Container>
  );
}

export default App;
