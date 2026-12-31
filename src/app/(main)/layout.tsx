import Nav from "../components/loop/Nav";
import Footer from "../components/loop/Footer";
import SmoothScroll from "../components/loop/SmoothScroll";
import SiteFrame from "../components/loop/SiteFrame";
import ConsoleEgg from "../components/ConsoleEgg";
import { RightClickGuard } from "../components/RightClickGuard";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SmoothScroll />
      <SiteFrame />
      <ConsoleEgg />
      <RightClickGuard />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
