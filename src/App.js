import './App.css';
import Section from './Components/Section';
import Header from './Components/Header';
import Collections from './Components/Collections';
import Footer  from './Components/Footer';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

function App() {

  return (
    <div>
      <Header/> 
      <Section/>
      <Collections/>
    <Footer/> 
    </div>
  );
}
export default App;
