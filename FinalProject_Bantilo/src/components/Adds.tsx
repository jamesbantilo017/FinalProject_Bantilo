import React, { useEffect, useState } from 'react';
import '../design_components/Adds.css';

interface AddOnItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface AddOnsProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

const addOns: AddOnItem[] = [
  { id: 1, name: 'Projectors', price: 300, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZujcuN_5qGZClHJGI5Kalf0hbZU0Nx3B3NA&s' },
  { id: 3, name: 'Microphones', price: 45, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmyai-UoVIQYozQIX_Sbh_gs0B39P_Pn4J6w&s' },
  { id: 4, name: 'Whiteboards', price: 80, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPr_mWNef3nqPJsB67_SyraDmvwRS1JHvH7g&s' },
  { id: 6, name: 'Signage', price: 80, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ3iAPYw8c5DSyf1g_hEmHT0wegGdKReVBTA&s' },
];

const AddOns: React.FC<AddOnsProps> = ({ onSelectionChange }) => {
  const [quantities, setQuantities] = useState<number[]>(Array(addOns.length).fill(0));

  const increment = (index: number) => {
    const newQuantities = [...quantities];
    newQuantities[index]++;
    setQuantities(newQuantities);
  };

  const decrement = (index: number) => {
    const newQuantities = [...quantities];
    if (newQuantities[index] > 0) newQuantities[index]--;
    setQuantities(newQuantities);
  };

  const totalCost = quantities.reduce((total, qty, i) => total + qty * addOns[i].price, 0);

  useEffect(() => {
    const selectedItems: ItemDetail[] = addOns
      .map((item, i) => ({
        name: item.name,
        unitCost: item.price,
        quantity: quantities[i],
        totalCost: quantities[i] * item.price,
      }))
      .filter(item => item.quantity > 0);

    onSelectionChange(selectedItems);
  }, [quantities, onSelectionChange]);

  return (
    <div className="addons-container">
      <h2 className="section-title">Add-ons Selection</h2>
      <div className="addons-grid">
        {addOns.map((item, index) => (
          <div key={item.id} className="addon-card">
            <img
              src={item.image}
              alt={item.name}
              className="addon-image"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
              }}
            />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <div className="quantity-controls">
              <button onClick={() => decrement(index)}>-</button>
              <span>{quantities[index]}</span>
              <button onClick={() => increment(index)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="total-cost">Total Cost: ${totalCost}</div>
    </div>
  );
};

export default AddOns;
