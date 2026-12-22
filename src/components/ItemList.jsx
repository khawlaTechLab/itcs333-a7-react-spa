export default function ItemList({ items, onSelect }){
  return(
    <div>
      <h2>Items List</h2>

      {items.map((item) =>(
        <p key={item.id}>
          <button onClick={() => onSelect(item)}>
            {item.name}
          </button>
        </p>
      ))}
      </div>
    );
}