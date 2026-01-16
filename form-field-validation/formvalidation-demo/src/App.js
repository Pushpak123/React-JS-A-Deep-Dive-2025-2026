import logo from './logo.svg';
import './App.css';
import { LoginComponent } from './components/LoginComponent';
import { SignUpFormComponent } from './components/SignUpFormComponent';

function App() {
  return (
    <div className="App">
    {/* <LoginComponent/> */}
    <SignUpFormComponent/>
    </div>
  );
}

export default App;
