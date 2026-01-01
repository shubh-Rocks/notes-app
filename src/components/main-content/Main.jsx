import { useState } from "react";

const Main = ({onAddTask}) => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title && !details) return;
    onAddTask({ title, details });

    setTitle("");
    setDetails("");
  };

  return (
    <div className=" bg-amber-300 w-10/12 h-1/3 rounded-4xl p-2 ">
      <form
        className="flex flex-col justify-center items-center"
        onSubmit={(e) => {
          submitHandler(e);
          console.log("form submitted");
        }}
      >
        {/* phela input */}
        <input
          className="m-5 border-2 text-2xl border-gray-500 rounded-full  p-2 pl-5"
          type="text"
          placeholder="Enter Your Notes Title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        ></input>

        {/* phela input */}

        <textarea
          className="text-bold text-3xl w-10/12 h-35 border-2 rounded-2xl border-gray-500 p-2"
          type="text"
          placeholder="write your note here..."
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>

        <button className="text-2xl active:scale-95 bg-amber-500 rounded-2xl mt-3.5 cursor-pointer p-3">
          Add note
        </button>
      </form>
    </div>
  );
};

export default Main;
