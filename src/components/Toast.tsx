"use client";
import { useEffect } from "react";
import styles from "./Toast.module.css";

export default function Toast({
  text, type="success", onClose
}: { text: string; type?: "success"|"error"; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 2000);
    return () => clearTimeout(t);
  }, [onClose]);

  return <div className={`${styles.toast} ${styles[type]}`}>{text}</div>;
}
