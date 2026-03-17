import styled from "styled-components"
import type { ReactNode } from "react"

const Container = styled.div`
  position: relative;
  overflow: hidden;

  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 10px 8px 10px 10px;

  width: 286px;

  background: #ffffff;

  box-shadow: 0px 0px 0px 1px rgba(24, 39, 75, 0.04),
    0px 4px 8px -4px rgba(24, 39, 75, 0.12),
    0px 4px 12px -2px rgba(24, 39, 75, 0.16);
  border-radius: 12px;

  gap: 2px;
`

const Left = styled.div`
  flex: none;

  height: 20px;
  display: flex;
  align-items: center;
`

const Middle = styled.div`
  flex: 1 1 auto;
  min-width: 0;

  padding-left: 2px;

  display: flex;
  flex-direction: column;
`

const Right = styled.div`
  flex: none;

  height: 20px;
  display: flex;
  align-items: center;
`

const Title = styled.div`
  flex: 1 1 auto;
  min-width: 0;

  display: flex;
  flex-direction: row;
`

const Body = styled.div`
  display: flex;
  flex-direction: row;
`

const ProgressBar = styled.div<{ $progress: number }>`
  position: absolute;
  bottom: 0;
  left: 0;
  width: ${({ $progress }) => `${$progress}%`};
  height: 2px;
  background: #266df0;
  border-radius: 0 1px 1px 0;
  transition: width 0.3s ease;
`

export function Toast({
  left,
  right,
  title,
  body,
  progress,
}: {
  left?: ReactNode
  right?: ReactNode
  title?: ReactNode
  body?: ReactNode
  progress?: number
}) {
  return (
    <Container>
      {left != null && <Left>{left}</Left>}
      <Middle>
        {title != null && <Title>{title}</Title>}
        {body != null && <Body>{body}</Body>}
      </Middle>
      {right != null && <Right>{right}</Right>}
      {progress != null && <ProgressBar $progress={progress} />}
    </Container>
  )
}
