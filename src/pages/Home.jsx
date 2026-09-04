import PageTransition from '../components/ui/PageTransition';
import Hero from '../components/sections/Hero';
import Brands from '../components/sections/Brands';
import HomeAbout from '../components/sections/HomeAbout';
import HomeServices from '../components/sections/HomeServices';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Statistics from '../components/sections/Statistics';
import ExecutiveTeam from '../components/sections/ExecutiveTeam';
import Process from '../components/sections/Process';
import CaseStudies from '../components/sections/CaseStudies';
import SchemaMarkup from '../components/SchemaMarkup';

export const Home = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://omenterprisesjpr.com/#website',
        url: 'https://omenterprisesjpr.com/',
        name: 'Digi Mitra Enterprises',
        description:
          'Enterprise digital marketing agency providing SEO, Google Ads, social media marketing, website development, branding, and digital growth solutions.',
        inLanguage: 'en',
      },
      {
        '@type': 'Organization',
        '@id': 'https://omenterprisesjpr.com/#organization',
        name: 'Digi Mitra Enterprises',
        url: 'https://omenterprisesjpr.com/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://omenterprisesjpr.com/logo.png',
        },
      },
    ],
  };
  return (
    <PageTransition>
      <SchemaMarkup schema={schema} />
      <main className="w-full overflow-hidden">
        <Hero />
        <Brands />
        <HomeAbout />
        <HomeServices />
        <WhyChooseUs />
        <Statistics />
        {/* <ExecutiveTeam /> */}
        <Process />
        <CaseStudies />
      </main>
    </PageTransition>
  );
};

export default Home;
