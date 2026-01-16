import logo from './logo.svg';
import './App.css';
import { NamesContext } from './components/ContextMain';
import Level1Child from './components/Level1Child';


function App() {
  const names=['test','demo','John','Jimy'];

  return (
   <>
   <NamesContext.Provider value={names}>
    <Level1Child/>
   </NamesContext.Provider>
   </>
  );
}

export default App;
