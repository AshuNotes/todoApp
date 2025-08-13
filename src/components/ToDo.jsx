import { Calendar, Plus } from "react-feather";
import { Items } from "./Items";
import { useEffect, useRef, useState } from "react";

export const ToDo = () => {
  const [todoList, setTodoList] = useState([]);
  const inputRef = useRef();
  const [hasLoaded, setHasLoaded] = useState(false);

  const add = () => {
    const inputText = inputRef.current.value.trim();

    if (inputText === "") {
      return null;
    }

    const item = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
    };

    setTodoList(
      [...todoList, item].sort((a, b) => a.isComplete - b.isComplete),
    );
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    setTodoList((prev) => {
      return prev.filter((todo) => todo.id != id);
    });
  };

  const toggleTodo = (id) => {
    setTodoList((prev) =>
      prev
        .map((todo) =>
          todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo,
        )
        .sort((a, b) => a.isComplete - b.isComplete),
    );
  };

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      setTodoList(JSON.parse(storedTodos));
    }
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList, hasLoaded]);

  const handleOnKeyDown = (e) => {
    if (e.key === "Enter") {
      add();
    }
  };

  return (
    <div className="relative flex min-h-[600px] w-[90%] max-w-md flex-col rounded-lg bg-black/10 backdrop-blur-2xl selection:bg-cyan-700 md:w-4/5">
      <div className="m-5 flex items-center justify-start gap-5">
        <Calendar className="size-8" />
        <h1 className="text-3xl">To-Do List</h1>
      </div>

      <div className="mx-5 flex items-center justify-between rounded-lg border border-slate-700 pr-2 md:pr-5">
        <input
          ref={inputRef}
          onKeyDown={handleOnKeyDown}
          className="flex-1 px-2 py-1 text-xl outline-none md:px-5 md:py-2"
          type="text"
          placeholder="Add a task ?..."
          name="text"
          id="text"
        />
        <button onClick={add} className="flex-none cursor-pointer">
          <Plus className="size-6" />
        </button>
      </div>

      <div>
        <Items
          todoList={todoList}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />
      </div>
    </div>
  );
};
