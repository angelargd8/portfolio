import Head from "next/head";
import { useEffect } from "react";

export default function SectionRoute({ section, label }) {
  const href = "/#" + section;
  useEffect(() => { window.location.replace(href); }, [href]);
  return <><Head><title>{label} · Angela García</title></Head><a href={href}>{label}</a></>;
}