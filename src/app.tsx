import styled from "styled-components"
import React from "react"
import { Instructions } from "./instructions"
import { Toaster } from "./toaster"

const Wrapper = styled.div`
  min-height: 100vh;
`

export function App() {
  return (
    <Wrapper>
      <Instructions />
      <Toaster />
    </Wrapper>
  )
}
