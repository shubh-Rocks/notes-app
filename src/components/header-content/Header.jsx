const Header = () => {
  return (
    <div className="flex flex-col relative items-center justify-center w-full gap-7">
      <div className="bg-purple-400 w-1/2 rounded-4xl flex justify-center items-center p-10 gap-10">
        <h1 className=" text-7xl font-bold text-purple-800">Notes App</h1>
        <img
          className="h-20 w-20"
          src="https://www.govdocs.com/wp-content/uploads/2024/06/Detailed-summary-pages-in-govdocs-paid-leave-solution-1.png"
          alt=""
        />
      </div>
      <span>
        <h2 className=" bg-blue-200 self-start absolute left-0 rounded-full  text-blue-500 mt-3 text-5xl p-4 font-semibold font-serif">
          Write Notes
        </h2>
      </span>
    </div>
  );
};

export default Header;
