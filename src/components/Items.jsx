import { useState } from "react";
import { Circle, CheckCircle, Trash2 } from "react-feather";

export const Items = ({ todoList, deleteTodo, toggleTodo }) => {
  return (
    <div className="mt-5 flex flex-col items-center">
      {todoList.map((todo, idx) => {
        let isTodo = todo.isComplete;
        return (
          <div
            key={todo.id}
            className="flex w-full items-center justify-between p-5 text-xl"
          >
            <div className="flex items-center space-x-5 break-words">
              <button
                onClick={() => toggleTodo(todo.id)}
                className="cursor-pointer"
              >
                {isTodo ? (
                  <CheckCircle className="shrink-0" />
                ) : (
                  <Circle className="shrink-0" />
                )}
              </button>
              <span className={`${isTodo ? "line-through" : ""}`}>
                {todo.text}
              </span>
            </div>
            <button
              className="cursor-pointer"
              onClick={() => deleteTodo(todo.id)}
            >
              <Trash2 />
            </button>
          </div>
        );
      })}
    </div>
  );
};
