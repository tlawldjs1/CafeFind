import CafeCard from '../CafeCard';

export default function CafeCardExample() {
  const sampleCafe = {
    name: "카공족 성수점",
    address: "서울시 성동구 성수동 123-45",
    hasOutlet: true,
    seats: 50,
    rating: 4.5,
    reviewCount: 128,
    link: "https://naver.me/example"
  };

  return (
    <div className="p-8 max-w-sm">
      <CafeCard cafe={sampleCafe} />
    </div>
  );
}
