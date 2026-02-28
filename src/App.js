// import logo from './logo.svg';
import './App.css';
import { Painting } from './components/Paintings';
import paintings from './assets/painting.json';
import { PaintingList } from './components/PaintingList';
import { Section } from './components/Section';
// const data ={
//   id: 'id-1',
//   url: 'https://cdn.pixabay.com/photo/2017/07/31/22/05/feathers-2561511_1280.jpg',
//   title: 'Feather. Art abstract',
//   price: 500,
//   author: {
//     tag: 'ractapopulous',
//     url: 'https://pixabay.com/users/ractapopulous-24766/',
//   }
// }

function App() {
  return (
    <div>
         {/* <PaintingList items={paintings}/> */}
         <Section title="Top недели"/>
                <PaintingList items={paintings}/>
         <Section/>
    </div>
 );
}

export default App;
