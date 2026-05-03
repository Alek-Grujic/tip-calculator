import { use, useState } from "react";

function App() {
  const [bill, setBill] = useState("");
  const [myTip, setMyTip] = useState(0);
  const [friendTip, setFriendTip] = useState(0);

  return (
    <div>
      <BillInput bill={bill} setBill={setBill} />

      <SelectPercentage onSelect={setMyTip} value={myTip}>
        <p>How did you like the sevice?</p>
      </SelectPercentage>

      <SelectPercentage onSelect={setFriendTip} value={friendTip}>
        <p>How did your friend like the sevise?</p>
      </SelectPercentage>

      {bill > 0 && (
        <BillingRes bill={bill} myTip={myTip} friendTip={friendTip} />
      )}

      <Reset
        setBill={setBill}
        setMyTip={setMyTip}
        setFriendTip={setFriendTip}
      />
    </div>
  );
}

function BillInput({ bill, setBill }) {
  return (
    <div>
      <p>How much was the bill?</p>
      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
    </div>
  );
}

function SelectPercentage({ children, onSelect, value }) {
  return (
    <div>
      {children}
      <select value={value} onChange={(e) => onSelect(Number(e.target.value))}>
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was okay (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing! (20%)</option>
      </select>
    </div>
  );
}

function BillingRes({ bill, myTip, friendTip }) {
  const tipAvr = (myTip + friendTip) / 2;
  const tip = bill * (tipAvr / 100);

  return (
    <div>
      <p>
        You pay ${bill + tip} (${bill} + ${tip} tip)
      </p>
    </div>
  );
}

function Reset({ setBill, setMyTip, setFriendTip }) {
  return (
    <div>
      <button
        onClick={() => {
          setBill("");
          setMyTip(0);
          setFriendTip(0);
        }}
        className="resetBtn"
      >
        RESET
      </button>
    </div>
  );
}

export default App;
