const Footer = ({ tasks = [] }) => {
  return (
    <div className="w-full h-96 p-4">
      <h1 className="text-5xl text-lime-700 bg-green-300 p-5 font-bold">
        Recent notes
      </h1>

      <div className="flex p-5 h-full gap-5 overflow-auto flex-wrap">
        {tasks.length === 0 ? (
          <div className="text-gray-600">No notes yet</div>
        ) : (
          tasks.map((task, idx) => (
            <div key={idx} className="h-50 w-45 rounded-2xl bg-red-400 p-4">
              <h3 className="font-bold text-xl">{task.title}</h3>
              <p>{task.details}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Footer;
