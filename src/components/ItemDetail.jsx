export default function ItemDetail({ item, onBack }){
  return(
    <div>
      <h2>Item Details</h2>

      <p><strong>Name:</strong> {item.name}</p>
      <p><strong>ID:</strong> {item.id}</p>

      <button onClick={onBack}>Back to List</button>
    </div>
  );
}