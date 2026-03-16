import styled from "styled-components";

const Button = styled.button`
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 6px;

  background: #ffffff;

  width: 20px;
  min-width: 20px;

  height: 20px;
  min-height: 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  cursor: pointer;

  &:hover {
    background: #f4f5f6;
  }
`;

export function CloseButton({ onClick }: { onClick?: () => void }) {
  return (
    <Button onClick={onClick}>
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9.35355 3.35014C9.54882 3.15487 9.54882 2.83829 9.35355 2.64303C9.15829 2.44777 8.84171 2.44777 8.64645 2.64303L6 5.28948L3.35355 2.64303C3.15829 2.44777 2.84171 2.44777 2.64645 2.64303C2.45118 2.83829 2.45118 3.15487 2.64645 3.35014L5.29289 5.99658L2.64645 8.64303C2.45118 8.83829 2.45118 9.15487 2.64645 9.35014C2.84171 9.5454 3.15829 9.5454 3.35355 9.35014L6 6.70369L8.64645 9.35014C8.84171 9.5454 9.15829 9.5454 9.35355 9.35014C9.54882 9.15487 9.54882 8.83829 9.35355 8.64303L6.70711 5.99658L9.35355 3.35014Z"
          fill="#5C5E63"
        />
      </svg>
    </Button>
  );
}
