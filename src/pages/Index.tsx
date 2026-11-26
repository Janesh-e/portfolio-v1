import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import PageField from "@/components/site/PageField";
import Work from "@/components/site/Work";
import MLWork from "@/components/site/MLWork";
import Process from "@/components/site/Process";
import Stack from "@/components/site/Stack";
import Record from "@/components/site/Record";
import Contact from "@/components/site/Contact";

const Index = () => {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PageField />
      <Nav />
      <main id="main" className="page-content">
        <Hero />
        <Work />
        <MLWork />
        <Process />
        <Stack />
        <Record />
        <Contact />
      </main>
    </>
  );
};

export default Index;
