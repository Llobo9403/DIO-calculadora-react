import { InputContainer } from "./styles";


export const InputComponent = ({ value }) => {
  return (
    <InputContainer>
        <input disabled value={value} />
    </InputContainer>
  );
};
