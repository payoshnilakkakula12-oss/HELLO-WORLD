import { react } from 'react';
import './App.css';
function App() {
  function test() {
    alert("Hellooo.....!");
  }
  return (
    <>
    <h1>Hello World!</h1>
    <button onClick ={test}>Click me to say Hello!</button>
    </>
  );
}
export default App;
