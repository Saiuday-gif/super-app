const TimerWidget = () => {
  const time = 0;

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="font-bold">Timer</h2>
      <div className="text-2xl">{time}s</div>
      <button className="mt-2 p-1 bg-blue-500 text-white rounded">
        Start
      </button>
    </div>
  );
};

export default TimerWidget;