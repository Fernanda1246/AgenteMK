import styles from "./Button.module.css";
import { PropsWithChildren } from "react";
type Variant = "primary"|"secondary"|"tertiary";

export default function Button({
  children, variant="primary", block=false, ...props
}: PropsWithChildren<{variant?:Variant;block?:boolean}&React.ButtonHTMLAttributes<HTMLButtonElement>>){
  return (
    <button className={[styles.btn,styles[variant],block?styles.block:""].join(" ")} {...props}>
      {children}
    </button>
  );
}
