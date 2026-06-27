import './App.css'
import { TextInput } from './components/TextInput.jsx';
import './components/button.css';

function App() {
  return(
    <div>
        <p>Hello, Welcome to my website!</p>
        <TextInput />
        <button className="spl-button">Login</button>
        <button className="spl-button">Sign Up</button>
    </div>
  );
}

export default App
