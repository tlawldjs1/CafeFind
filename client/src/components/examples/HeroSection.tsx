import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onSearchClick={() => console.log('Search clicked')}
    />
  );
}
