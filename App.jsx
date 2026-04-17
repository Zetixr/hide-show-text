import './App.css'
import { useState } from 'react'

export default function App() {
  const [text, setText] = useState("");
  const [visible, setVisible] = useState(true);

  return (
    <div className="card">
      <input onChange={(e) => setText(e.target.value)} className="inpt"/>
      
      {visible && <p className='p-text'>{text}</p>}
      
      <button className='btn-show' onClick={() => setVisible(true)}>SHOW</button>
      <button className='btn-hide' onClick={() => setVisible(false)}>HIDE</button>
    </div>
  );
}