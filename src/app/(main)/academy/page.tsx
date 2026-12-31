import type { Metadata } from "next";
import Academy from "../../components/loop/Academy";

export const metadata: Metadata = {
  title: "Effront Academy - Michael Bullet",
  description:
    "The hands-on security academy I built: tracks, isolated labs and the ECWP certification.",
};

export default function AcademyPage() {
  return <Academy />;
}
