import SearchResults from '../SearchResults';

export default function SearchResultsExample() {
  const sampleCafes = [
    {
      name: "카공족 성수점",
      address: "서울시 성동구 성수동 123-45",
      hasOutlet: true,
      seats: 50,
      rating: 4.5,
      reviewCount: 128
    },
    {
      name: "스터디카페 강남",
      address: "서울시 강남구 역삼동 456-78",
      hasOutlet: true,
      seats: 80,
      rating: 4.7,
      reviewCount: 256
    },
    {
      name: "조용한 카페",
      address: "서울시 성북구 정릉동 789-01",
      hasOutlet: false,
      seats: 30,
      rating: 4.2,
      reviewCount: 64
    }
  ];

  return (
    <SearchResults 
      cafes={sampleCafes}
      searchPerformed={true}
    />
  );
}
