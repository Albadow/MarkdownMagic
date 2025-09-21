import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onConvertClick={() => console.log('Convert Now clicked')} 
    />
  );
}