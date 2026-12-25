import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { TypingStage } from "./TypingStage";
import styles from "./TypingText.module.css";

const segmenter = new Intl.Segmenter("ja", { granularity: "grapheme" });

export function TypingText({
  children,
  interval = 30,
}: {
  children: ReactNode;
  interval?: number;
}) {
  let count = 0; // 全タグを通した文字の順番

  const walk = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === "string" || typeof child === "number") {
        const text = String(child);
        return (
          <>
            <span className={styles.srOnly}>{text}</span>
            <span aria-hidden="true">
              {Array.from(segmenter.segment(text), ({ segment }, i) => (
                <span
                  key={i}
                  className={styles.char}
                  style={{ animationDelay: `${count++ * interval}ms` }}
                >
                  {segment}
                </span>
              ))}
            </span>
          </>
        );
      }

      if (
        isValidElement<{ children?: ReactNode }>(child) &&
        child.props.children != null
      ) {
        return cloneElement(child, undefined, walk(child.props.children));
      }

      return child; // <br /> などはそのまま
    });

  return <TypingStage>{walk(children)}</TypingStage>;
}
