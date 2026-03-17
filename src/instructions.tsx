import { Toast } from "./picasso/toast"
import { Text } from "./picasso/text"
import { CloseButton } from "./picasso/close-button"
import { TickSymbol } from "./picasso/tick-symbol"
import { TextButton } from "./picasso/text-button"
import { toast, updateToast, dismissToast } from "./toast-store"
import styled from "styled-components"

const Paragraph = styled.p`
  padding: 14px 14px 0;
  color: #232529;

  font-family: monospace;
`

const Body = styled(Text)`
  max-width: 100%;
`

const Block = styled.div`
  padding: 16px 14px 0;
`

export function Instructions() {
  return (
    <div>
      <Paragraph>Hello!</Paragraph>
      <Paragraph>
        Here are some examples of the presentational toast component that we've
        already built:
      </Paragraph>
      <Block>
        <Toast
          title={<Text variant="primary">This is a toast</Text>}
          right={<CloseButton />}
        />
      </Block>
      <Block>
        <Toast
          title={<Text variant="primary">This is a toast with a title...</Text>}
          body={<Body variant="secondary">...and a body!</Body>}
          right={<CloseButton />}
        />
      </Block>
      <Block>
        <Toast
          left={<TickSymbol />}
          title={<Text variant="primary">This toast has a symbol</Text>}
          right={<CloseButton />}
        />
      </Block>
      <Block>
        <Toast
          title={<Text variant="primary">This toast can't be dismissed</Text>}
        />
      </Block>
      <Paragraph></Paragraph>
      <Paragraph>
        Build your toast system so it can be triggered programmatically from
        anywhere in the app, then use scenarios like auto-dismiss,
        non-dismissable toasts, and stacked toasts to verify behavior.
      </Paragraph>
      <Block style={{ display: "flex", gap: 8 }}>
        <TextButton
          onClick={() =>
            toast({ title: <Text variant="primary">Simple toast</Text> })
          }
        >
          Simple toast
        </TextButton>
        <TextButton
          onClick={() =>
            toast({
              icon: <TickSymbol />,
              title: <Text variant="primary">File uploaded</Text>,
              body: <Body variant="secondary">report.pdf was saved</Body>,
            })
          }
        >
          With icon &amp; body
        </TextButton>

        <TextButton
          onClick={() =>
            toast({
              title: <Text variant="primary">Non-closeable toast</Text>,
              closeable: false,
            })
          }
        >
          Non-closeable toast
        </TextButton>

        <TextButton
          onClick={() =>
            toast({
              title: (
                <span>
                  <Text variant="primary">Processing...</Text>
                  <Text variant="link">This is a link</Text>
                  <Text variant="strong">This is a strong text</Text>
                </span>
              ),
            })
          }
        >
          With Rich Text
        </TextButton>

        <TextButton
          onClick={() =>
            toast({
              title: <Text variant="primary">Processing...</Text>,
              progress: 50,
            })
          }
        >
          With Progress Bar
        </TextButton>
        <TextButton
          onClick={() => {
            const id = toast({
              icon: <TickSymbol />,
              title: <Text variant="primary">Uploading file...</Text>,
              body: <Body variant="secondary">0%</Body>,
              progress: 0,
              closeable: false,
              duration: 0,
            })
            let progress = 0
            const interval = setInterval(() => {
              progress += 20
              if (progress >= 100) {
                progress = 100
                clearInterval(interval)
                updateToast(id, {
                  icon: <TickSymbol />,
                  title: <Text variant="primary">Upload complete</Text>,
                  body: <Body variant="secondary">report.pdf</Body>,
                  progress: 100,
                  closeable: true,
                })
                setTimeout(() => dismissToast(id), 3000)
              } else {
                updateToast(id, {
                  body: (
                    <Body variant="secondary">{Math.round(progress)}%</Body>
                  ),
                  progress: Math.round(progress),
                })
              }
            }, 300)
          }}
        >
          Fake upload
        </TextButton>
      </Block>
    </div>
  )
}
