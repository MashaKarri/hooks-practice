import "./App.css";
import { Counter } from "./components/Counter/Counter.js";
import { ChangeColor } from "./components/ChangeColor/ChangeColor.js";
import { Clock } from "./components/Clock/Clock.js";
import { Pockemon } from "./components/Pockemon/Pockemon.js";
import { Form } from "./components/Form/Form.js";
import { ColorButtons } from "./components/ColorButtons/ColorButtons.js";
import { TodoList } from "./components/TodoList/TodoList.js";

function App() {
  return (
    <div className="App">
      <h2 className="title">Task №1</h2>
      <Counter />

      <h2 className="title">Task №2</h2>
      <ChangeColor />

      <h2 className="title">Task №3</h2>
      <Clock />

      <h2 className="title">Task №4</h2>
      <Pockemon />

      <h2 className="title">Task №5</h2>
      <Form />

      <h2 className="title">Task №6</h2>
      <ColorButtons />

      <h2 className="title">Task №7</h2>
      <TodoList />
    </div>
  );
}

export default App;
