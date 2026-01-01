import { useState } from "react";
import Header from "./components/header-content/Header";
import Main from "./components/main-content/main";
import Footer from "./components/footer-content/footer";

const App = () => {
  const [task, setTask] = useState([]);

  const addTask = (task) => {
    setTask((pre) => [...pre, task]);
  };

  return (
    <div className="bg-orange-100 h-full p-5 scroll-auto w-screen flex flex-col items-center justify-start gap-30">
      <Header />
      <Main onAddTask={addTask} />
      <Footer tasks={task} />
    </div>
  );
};

export default App;
