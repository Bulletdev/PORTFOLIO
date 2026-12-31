import {
  Hero,
  Intro,
  Manifesto,
  Expertise,
  Cases,
  Proof,
  Method,
  About,
  Cta,
} from "../components/loop/Sections";

// Mantido para os componentes da home antiga (orfaos nesta branch) compilarem.
export interface ProjectsProps {
  onSetExperienceSection?: () => void;
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="lpanel">
        <Intro />
        <Manifesto />
        <Expertise />
        <Cases />
        <Proof />
        <Method />
        <About />
        <Cta />
      </div>
    </>
  );
}
