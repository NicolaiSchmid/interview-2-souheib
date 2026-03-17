import { createPortal } from "react-dom"
import styled from "styled-components"
import { useToastStore, dismissToast } from "./toast-store"
import { Toast } from "./picasso/toast"
import { CloseButton } from "./picasso/close-button"

const OFFSET_Y = 8
const SCALE_STEP = 0.05
const MAX_VISIBLE = 5

const Container = styled.div`
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 9999;
`

const ToastWrapper = styled.div<{ $index: number }>`
  position: ${({ $index }) => ($index === 0 ? "relative" : "absolute")};
  bottom: 0;
  right: 0;
  transform-origin: bottom center;
  transform: ${({ $index }) =>
    `translateY(${$index * OFFSET_Y}px) scale(${1 - $index * SCALE_STEP})`};
  z-index: ${({ $index }) => -$index};
  opacity: ${({ $index }) => ($index < MAX_VISIBLE ? 1 : 0)};
  transition: transform 0.25s ease, opacity 0.25s ease;
  pointer-events: ${({ $index }) => ($index === 0 ? "auto" : "none")};
`

export function Toaster() {
  const toasts = useToastStore()

  if (toasts.length === 0) return null

  const reversed = [...toasts].reverse()

  return createPortal(
    <Container>
      {reversed.map((entry, index) => (
        <ToastWrapper key={entry.id} $index={index}>
          <Toast
            left={entry.icon}
            title={entry.title}
            body={entry.body}
            right={
              entry.closeable ? (
                <CloseButton onClick={() => dismissToast(entry.id)} />
              ) : null
            }
            progress={entry.progress}
          />
        </ToastWrapper>
      ))}
    </Container>,
    document.body
  )
}
