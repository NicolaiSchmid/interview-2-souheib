import styled from "styled-components";

export const TextButton = styled.button`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 2px 6px;

  border: none;
  margin: 0;

  border-radius: 6px;

  font-family: "Inter";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.02em;

  color: #266df0;
  background: none;

  cursor: pointer;

  &:hover {
    background: #f4f5f6;
  }
`;
