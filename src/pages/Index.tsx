import SEO from "@/components/SEO";
import SprintBuildsLanding from "@/components/SprintBuildsLanding";
import {
  productSchema,
  softwareApplicationSchema,
  buildHowToSchema,
} from "@/lib/seo";

const Index = () => {
  return (
    <>
      <SEO
        title="SprintBuild — Custom Software in 2 Weeks for $2,000"
        description="Get a production-ready MVP or internal tool built in 14 days. Flat $2,000 fee. No scope creep, no delays, no surprises. AI-augmented engineering team."
        canonical="/"
        schema={[productSchema(), softwareApplicationSchema(), buildHowToSchema()]}
      />
      <SprintBuildsLanding />
    </>
  );
};

export default Index;
