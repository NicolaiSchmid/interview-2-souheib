import styled from "styled-components"

const Primary = styled.span`
  font-family: "Inter";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.02em;

  color: #232529;
`

const Secondary = styled.span`
  font-family: "Inter";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.02em;

  color: #9fa1a7;
`

const Link = styled.a`
  font-family: "Inter";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.02em;
  color: #266df0;
`

const Strong = styled.strong`
  font-family: "Inter";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.02em;
`

type TextVariant = "primary" | "secondary" | "link" | "strong"

export function Text({
  variant,
  className,
  children,
}: {
  variant: TextVariant
  className?: string
  children: React.ReactNode
}) {
  switch (variant) {
    case "primary": {
      return <Primary className={className}>{children}</Primary>
    }

    case "secondary": {
      return <Secondary className={className}>{children}</Secondary>
    }
    case "link": {
      return <Link className={className}>{children}</Link>
    }
    case "strong": {
      return <Strong className={className}>{children}</Strong>
    }
  }
}
