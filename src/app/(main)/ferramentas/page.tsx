import type { Metadata } from "next";
import Arsenal from "../../components/loop/Arsenal";

export const metadata: Metadata = {
  title: "Arsenal - Michael Bullet",
  description:
    "Offensive security tools I built, plus the Effront Academy lab arsenal.",
};

export default function FerramentasPage() {
  return <Arsenal />;
}
