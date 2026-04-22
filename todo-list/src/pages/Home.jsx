import FormInput from "../components/FormInput";
import ItemList from "../components/ItemList";

export default function Home() {
  return (
    <div className="container">
      <h1>E-Inventory Masjid</h1>
      <FormInput />
      <ItemList />
    </div>
  );
}