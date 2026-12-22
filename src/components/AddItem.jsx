import { useState } from 'react';

export default function AddItem({ onAdd }){
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e){
    e.preventDefault();

    if (name.trim() === ''){
      setError('Please enter an item name');
      return;
    }
    onAdd(name);
    setName('');
    setError('');
  }
return(

    <div>
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter item name"
        />

        <button type="submit">Add Item</button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}