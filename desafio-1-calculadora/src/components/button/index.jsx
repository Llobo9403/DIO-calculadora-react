import { ButtonContainer } from "./styles";

export const ButtonComponent = ({label, onClick}) => {
  return (
    <ButtonContainer onClick={onClick}>
      {label}
    </ButtonContainer>
  );
}