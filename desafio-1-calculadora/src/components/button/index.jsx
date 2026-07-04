import { ButtonContainer } from "./styles";

export const ButtonComponent = ({label, onClick}) => {
  return (
    <ButtonContainer onClick={onClick} type="button">
      {label}
    </ButtonContainer>
  );
}