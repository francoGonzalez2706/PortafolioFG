import { motion, type HTMLMotionProps } from "framer-motion";
import type { PointerEvent } from "react";
import styles from "./SpotlightCard.module.css";

type Props = HTMLMotionProps<"div">;

/**
 * Card with a soft light that follows the pointer.
 * The pointer position is written to CSS variables, so moving the mouse
 * never triggers a React re-render.
 */
export const SpotlightCard = ({ className, onPointerMove, ...rest }: Props) => {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`,
    );
    onPointerMove?.(event);
  };

  return (
    <motion.div
      className={`${styles.card} ${className ?? ""}`}
      onPointerMove={handlePointerMove}
      {...rest}
    />
  );
};
