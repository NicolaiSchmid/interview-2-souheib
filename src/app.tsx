import styled from "styled-components";
import React from "react";
import { Instructions } from "./instructions";

const Wrapper = styled.div`
  min-height: 100vh;
`;

export function App() {
  return (
    <Wrapper>
      <Instructions />
    </Wrapper>
  );
}
