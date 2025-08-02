import React, { useState } from 'react';
import FirstPage from './components/FirstPage';
import ConferenceSelection from './components/ConferenceSelection';
import Adds from './components/Adds';
import MainMenu from './components/MainMenu';
import TotalExpense from './components/TotalExpense';
import './App.css';

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number | string;
  totalCost: number;
}

const App: React.FC = () => {
  const [page, setPage] = useState<'landing' | 'product'>('landing');
  const [showPopup, setShowPopup] = useState(false);

  const [productItems, setProductItems] = useState<ItemDetail[]>([]);
  const [addOnItems, setAddOnItems] = useState<ItemDetail[]>([]);
  const [mealItems, setMealItems] = useState<ItemDetail[]>([]);

  const items = [...productItems, ...addOnItems, ...mealItems];
  const total = items.reduce((acc, item) => acc + item.totalCost, 0);

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <h2 className="navbar-title">Conference Expense Planner</h2>
          <div className="navbar-right">
          <nav className="navbar-links">
           <a className="nav-button" href="#venue">Venue</a>
           <a className="nav-button" href="#addons">Add-ons</a>
           <a className="nav-button" href="#meals">Meals</a>
          </nav>

            <button onClick={() => setShowPopup(true)} className="show-details-button">
              Show Details
            </button>
          </div>
        </div>
      </header>

      {page === 'landing' ? (
  <FirstPage onGetStarted={() => setPage('product')} />
) : (
  <>
    <section id="venue">
      <div className="section-container">
        <ConferenceSelection onSelectionChange={setProductItems} />
      </div>
    </section>
    <section id="addons">
      <div className="section-container">
        <Adds onSelectionChange={setAddOnItems} />
      </div>
    </section>
    <section id="meals">
      <div className="section-container">
        <MainMenu onSelectionChange={setMealItems} />
      </div>
    </section>
  </>
)}


      {showPopup && (
        <TotalExpense onClose={() => setShowPopup(false)} items={items} totalCost={total} />
      )}
    </>
  );
};

export default App;
