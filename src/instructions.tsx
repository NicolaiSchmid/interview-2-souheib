import { Toast } from "./picasso/toast";
import { Text } from "./picasso/text";
import { CloseButton } from "./picasso/close-button";
import { TickSymbol } from "./picasso/tick-symbol";
import styled from "styled-components";

const Paragraph = styled.p`
  padding: 14px 14px 0;
  color: #232529;

  font-family: monospace;
`;

const Body = styled(Text)`
  max-width: 100%;
`;

const Block = styled.div`
  padding: 16px 14px 0;
`;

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
    </div>
  );
}
