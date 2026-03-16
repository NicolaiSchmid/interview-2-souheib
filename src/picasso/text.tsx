import styled from "styled-components";

const Primary = styled.span`
  font-family: "Inter";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.02em;

  color: #232529;
`;

const Secondary = styled.span`
  font-family: "Inter";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.02em;

  color: #9fa1a7;
`;

export function Text({
  variant,
  className,
  children,
}: {
  variant: "primary" | "secondary";
  className?: string;
  children: React.ReactNode;
}) {
  switch (variant) {
    case "primary": {
      return <Primary className={className}>{children}</Primary>;
    }

    case "secondary": {
      return <Secondary className={className}>{children}</Secondary>;
    }
  }
}
