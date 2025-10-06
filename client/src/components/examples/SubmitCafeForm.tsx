import SubmitCafeForm from '../SubmitCafeForm';

export default function SubmitCafeFormExample() {
  return (
    <div className="p-8">
      <SubmitCafeForm 
        onSubmit={(data) => console.log('Cafe submitted:', data)}
      />
    </div>
  );
}
