import { useState } from "react";

import {
  Wrapper,
  Title,
  Input,
  Button,
  List,
  Item,
} from "./TodoList.styled.js";

export const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const addTask = () => {
    if (text.trim() === "") return;

    setTasks([...tasks, text]);
    setText("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((task, i) => i !== index));
  };

  return (
    <Wrapper>
      <Title>Todo List</Title>

      <div>
        <Input
          type="text"
          placeholder="Enter task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <Button onClick={addTask}>Додати</Button>
      </div>

      <List>
        {tasks.map((task, index) => (
          <Item key={index}>
            {task}
            <button onClick={() => deleteTask(index)}>Видалити</button>
          </Item>
        ))}
      </List>
    </Wrapper>
  );
};
