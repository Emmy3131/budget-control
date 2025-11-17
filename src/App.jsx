import { FaBell, FaHandHoldingUsd, FaMoneyBillWave, FaTrash } from "react-icons/fa";
import { CiWallet } from "react-icons/ci";
import user from "./assets/user.jpg";
import { useState } from "react";

function App() {
  const [items, setItems] = useState([])
  console.log(items);

  const handleAddItem = item => {
    setItems(oldItems => [...oldItems, item])
  }

  const handleDeletItem = (id) =>{
    const filteredItems = items.filter(i => i.id !==id);
    setItems(filteredItems);
  }

  const totalIncome = items
    .filter(item => item.type === 'inc')
    .reduce((sum, item) => sum + item.totalPrice, 0);

  const totalExpenses = items
    .filter(item => item.type === 'exp')
    .reduce((sum, item) => sum + item.totalPrice, 0);

  const availableBudget = totalIncome - totalExpenses;

  return (
    <div>
      <Header />
      <RenderStatCard 
      totalIncome={totalIncome} 
      totalExpenses={totalExpenses} 
      availableBudget={availableBudget}
      />
      <AddForm onAddItem={handleAddItem} />
      <ItemsContainer items={items} onDelet={handleDeletItem}/>
    </div>
  )
}

function Header() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex md:px-0 px-3 items-center justify-between py-5">
        <div>
          <h1 className="text-2xl font-bold">Budget</h1>
        </div>

        <div className="flex items-center">
          <FaBell size={32} className="mr-6 cursor-pointer" />

          <img
            className="w-[40px] h-[40px] object-cover rounded-full mr-3"
            src={user}
            alt="user"
          />

          <select className="text-xl pr-2">
            <option value="">Emmanuel</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, content, balance, bg, iconBg, textColor, extra }) {
  return (
    <div
      className={`${bg} ${textColor} py-6 px-5 rounded-md shadow-md w-full mt-5`}
    >
      <div className="flex justify-between">
        <div className={`${iconBg} h-10 w-10 rounded-full flex justify-center items-center mb-4`}>
          {icon}
        </div>
        {extra && (
          <p className="text-right mt-2 text-red-500 font-semibold">{extra}</p>
        )}
      </div>

      <p className="text-sm opacity-80 mb-1">{content}</p>

      <h1 className="text-2xl font-bold flex items-center gap-1">
        <span>₦</span> {balance}
      </h1>


    </div>
  );
}

function RenderStatCard({ totalIncome, totalExpenses, availableBudget }) {
  return (
    <div className="shadow-md">
      <div className="flex justify-between gap-5 md:px-0 px-4 items-center max-w-6xl mx-auto p-10 m-10">

        {/* Available Budget */}
        <StatCard
          icon={<CiWallet className="text-white" />}
          content={`Available Budget in November 2025`}
          balance={availableBudget}
          bg="bg-[#0d4054]"
          iconBg="bg-[#266075]"
          textColor="text-white"
        />

        {/* Income */}
        <StatCard
          icon={<FaHandHoldingUsd className="text-[#266075]" />}
          content="Income"
          balance={totalIncome}
          bg="bg-[#f0fbff]"
          iconBg="bg-[#d9eff7]"
          textColor="text-black"
        />

        {/* Expenses */}
        <StatCard
          icon={<FaMoneyBillWave className="text-[#f44336]" />} extra={totalIncome > 0 ? `${((totalExpenses / totalIncome) * 100).toFixed(2)}%` : '0%'}
          content="Expenses"
          balance={totalExpenses}
          bg="bg-[#fef2f2]"
          iconBg="bg-[#fde9e9]"
          textColor="text-black"

        />

      </div>
    </div>
  )
}


function AddForm({ onAddItem }) {
  const [type, setType] = useState('inc');
  const typeClass = type === 'exp' ? "focus-within:border-red-500" : "focus-within:border-green-500";

  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [date, setDate] = useState('');



  const handleSumit = (e) => {
    e.preventDefault();

    if (!item || !quantity || !unitPrice || !date) {
      alert("Please fill in all fields");
      return;
    }

    const newItem = {
      id: Date.now(),
      type,
      item,
      quantity: parseInt(quantity),
      unitPrice: parseFloat(unitPrice),
      totalPrice: parseInt(quantity) * parseFloat(unitPrice),
      date,
    };

    onAddItem(newItem)

    setItem('');
    setQuantity('');
    setUnitPrice('');
    setDate('');



  }

  return (

    <div className="py-10 my-10 rounded-md shadow-md">
      <div className="max-w-6xl mx-auto">
        <form className="md:text-start text-center" id="add-form">
          <div className="md:flex inline-block justify-between items-center border-2  border-gray-200 p-3 rounded-md">

            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={`md:w-[13%] w-full md:mb-0 mb-5 border-2 p-[10px] rounded-md outline-none 
                ${typeClass}
              `}

            >
              <option value="inc">Income</option>
              <option value="exp" >Expenses</option>
            </select>

            <div className={`form-group flex items-center md:mb-0 mb-5 border-2 rounded-md pl-2 border-black ${typeClass}`}>
              <label className="mr-2">Item</label>
              <input
                type="text"
                id="item"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className={`w-full text-lg font-bold outline-none pl-2 py-2 border-l-2 rounded-md border-black
                  ${typeClass}
                  `}
              />
            </div>

            <div className={`form-group flex items-center md:mb-0 mb-5 border-2 rounded-md pl-2 border-black ${typeClass}`}>
              <label className="mr-2">Quantity</label>
              <input
                type="number"
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={`w-[40px] text-lg font-bold outline-none pl-2 py-2 border-l-2 rounded-md border-black ${typeClass}`}
              />
            </div>

            <div className={`form-group flex items-center md:mb-0 mb-5 border-2 rounded-md pl-2 border-black ${typeClass}`}>
              <label className="mr-2">Unit Price</label>
              <input
                type="number"
                id="unit-price"
                value={unitPrice}
                onChange={(e) => setUnitPrice(e.target.value)}
                className={`w-[100px] text-lg font-bold outline-none pl-2 py-2 border-l-2 rounded-md border-black ${typeClass}`}
              />
            </div>

            <div className={`form-group border-2 border-black py-2 px-2 rounded-md md:mb-0 mb-5 ${typeClass}`}>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} id="date" className="outline-none" />
            </div>

            <div className="ml-4">
              <button
                type="button"
                id="add-btn"
                onClick={handleSumit}
                className="py-2 px-4 bg-[#0d4054] text-white rounded-md hover:bg-gray-800 transition-all duration-300 hover:text-red-100"
              >
                Add Record
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

function ItemsContainer({ items, onDelet }) {
  const income = items.filter(item => item.type === 'inc');
  const expenses = items.filter(item => item.type === 'exp');



  return (
    <div className="py-10 my-10 rounded-md shadow-md">
      <div className="max-w-6xl mx-auto">
        <div className="md:flex block gap-5 md:px-0 px-3" id="items-container">

          <IncomeList income={income} onDelet={onDelet}/>
        
          <ExpensesList expenses={expenses} onDelet={onDelet} totalIncome={income.reduce((sum, i)=> sum +i.totalPrice, 0 )}/>

        </div>
      </div>
    </div>
  );
}

function IncomeList({ income, onDelet }) {
  return (
    <aside className="md:w-[50%] w-full md:mb-0 mb-5 border-2  border-gray-200 py-5 px-3 rounded-md">
      <div className="flex border-b-2  border-gray-200 py-3 px-2 justify-between">
        <h1 className="font-bold">Income</h1>
      </div>

      <div id="income-container">
        {income.map((inc, index)=> (
          <div
            key={index}
            id="inc-1"
            className="flex md:flex-nowrap flex-wrap md:gap-0 gap-8 md:text-start text-center border-2  border-gray-200 rounded-md mt-5 px-2 py-5"
          >
            <div className="mr-5">
              <p className="text-xs">Item</p>
              <h1 className="font-medium">{inc.item}</h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Quantity</p>
              <h1 className="font-medium">{inc.quantity}</h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Date</p>
              <h1 className="font-medium">{inc.date}</h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Unit Price</p>
              <h1 className="flex items-center gap-2 font-medium">
                <span>&#x20A6;</span> {inc.unitPrice.toLocaleString()}
              </h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Total Price</p>
              <h1 className="flex items-center gap-2 font-medium">
                <span>&#x20A6;</span> {(inc.quantity * inc.unitPrice).toLocaleString()}
              </h1>
            </div>

            <div className="md:mx-0 mx-auto">
              <p className="text-xs">Action</p>
              <FaTrash onClick={()=>onDelet(inc.id)}  className="text-red-500"/>
            </div>
          </div>
        ))}

      </div>
    </aside>
  )
}

function ExpensesList({expenses, onDelet, totalIncome}) {
  return (
    <aside className="md:w-[50%] w-full border-2 border-gray-200 py-5 px-3 rounded-md">
      <div className="flex border-b-2  border-gray-200 py-3 px-2 justify-between">
        <h1 className="font-bold">Expenses</h1>
      </div>

      <div id="expenses-container">
        {expenses.map(exp =>(
          <div className="flex md:flex-nowrap flex-wrap md:gap-0 gap-8 md:text-start text-center border-2  border-gray-200 rounded-md mt-5 px-2 py-5">

            <div className="mr-5">
              <p className="text-xs">Item</p>
              <h1 className="font-medium">{exp.item}</h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Quantity</p>
              <h1 className="font-medium">{exp.quantity}</h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Date</p>
              <h1 className="font-medium">{exp.date}</h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Unit Price</p>
              <h1 className="flex items-center gap-2 font-medium">
                <span>&#x20A6;</span> {exp.unitPrice}
              </h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Total Price</p>
              <h1 className="flex items-center gap-2 font-medium">
                <span>&#x20A6;</span> {(exp.quantity * exp.unitPrice)}
              </h1>
            </div>

            <div className="mr-5">
              <p className="text-xs">Percentage</p>
              <h1 className="flex items-center gap-2 font-medium">{
                totalIncome > 0 ? `${((exp.totalPrice / totalIncome) * 100).toFixed(2)}%` : '0%'}
                </h1>
            </div>

            <div className="md:mx-0 mx-auto">
              <p className="text-xs text-center">Action</p>
              <div className="text-center text-red-400 mt-2">
              <FaTrash onClick={() =>onDelet(exp.id)} className="text-red-500"/>
              </div>
            </div>
          </div>
        ))}

      </div>
    </aside>
  )
}

export default App