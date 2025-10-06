import LocationSelector from '../LocationSelector';

export default function LocationSelectorExample() {
  return (
    <div className="p-8">
      <LocationSelector 
        onSearch={(district, dong) => console.log('Search:', district, dong)}
      />
    </div>
  );
}
