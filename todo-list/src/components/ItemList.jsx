import { useSelector, useDispatch } from "react-redux";
import { deleteItem } from "../features/inventory/inventorySlice";

export default function ItemList() {
  const items = useSelector((state) => state.inventory);
  const dispatch = useDispatch();

  return (
    <table>
      <thead>
        <tr>
          <th>No</th>
          <th>Nama Barang</th>
          <th>Kuantitas</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={item.id}>
            <td>{index + 1}</td>
            <td>{item.name}</td>
            <td>{item.qty}</td>
            <td>
              <button onClick={() => dispatch(deleteItem(item.id))}>
                Hapus
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}