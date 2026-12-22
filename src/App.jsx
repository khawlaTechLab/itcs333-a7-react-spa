import ItemList from './components/ItemLis';
import ItemDetail from './components/ItemDetail';
import AddItem from './components/AddItem';

export default function App(){
  const [items, setItems] =useState([]);
  const [selectedItem, setSelectedItem] =useState(null);
  const [loading, setLoading] =useState(true);
  const [error, setError] =useState('');

  async function getItems(){
    try{
      setLoading(true);
      setError('');

      const response = await fetch('/api/items');

      if (!response.ok){
        throw new Error('Failed to load items');
      }
const data = await response.json();
      setItems(Array.isArray(data) ? data : data.items);
    } catch (err){
      setError('Failed to load items');
    } finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    getItems();
  }, []);

  async function addItem(name){
    try{
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name })
      });

      if (!response.ok){
      throw new Error('Failed to add item');
      }

      setSelectedItem(null);
      getItems();
    } catch (err) {
      setError('Failed to add item');
    }
  }

  return(
    <div>
    <h1>Items</h1>

    {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}
    {!loading && !error &&(
    <>
    {selectedItem ? (
   <ItemDetail
    item={selectedItem}
        onBack={() => setSelectedItem(null)}
         />
          ):(
         <>
        <ItemList
        items={items}
        onSelect={setSelectedItem}
         />
       <AddItem onAdd={addItem} />
        </>
         )}
       </>
       )}
     </div>
  );
}