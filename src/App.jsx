import { ToDo } from "./components/ToDo";

export const App = () => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-5 bg-gradient-to-br from-blue-500 via-cyan-400 to-cyan-200 pb-16">
      <div>
        <h1 className="pb-10 text-5xl md:pb-0">ToDo - App</h1>
      </div>
      <ToDo />
    </div>
  );
};
