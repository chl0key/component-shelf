var e=`// Written for Chloe's component shelf (not copied from FeralUI).
// A plain stand-in for TextMorph from the torph package, which this shelf does not install.
// It renders the text as-is; the ease and numbers props are accepted and ignored.
import type { ElementType, ReactNode } from "react";

type TextMorphProps = {
  as?: ElementType;
  className?: string;
  ease?: unknown;
  numbers?: boolean;
  children?: ReactNode;
};

export function TextMorph({ as: Tag = "span", className, children }: TextMorphProps) {
  return <Tag className={className}>{children}</Tag>;
}
`;export{e as default};