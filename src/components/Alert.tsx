interface Props {
  massage: string;
  massageType: "success" | "error" | "warning";
  onClose?: () => void;
}
const Alert = ({ massage, massageType, onClose }: Props) => {
  return (
    <>
      {massageType === "success" && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded justify-between flex-center">
          <strong className="font-bold">موفقیت!</strong>
          <span className="block sm:inline"> {massage}</span>
          {onClose && (
            <button
              onClick={onClose}
              className="m-0  text-xl font-bold hover:text-gray-700"
            >
              &times; {/* این همون ضربدر × است */}
            </button>
          )}
        </div>
      )}
      {massageType === "error" && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded flex-center justify-between">
          <strong className="font-bold">خطا!</strong>
          <span className="block sm:inline"> {massage}</span>
          {onClose && (
            <button
              onClick={onClose}
              className="m-0  text-xl font-bold hover:text-gray-700"
            >
              &times; {/* این همون ضربدر × است */}
            </button>
          )}
        </div>
      )}
      {massageType === "warning" && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded flex-center justify-between">
          <strong className="font-bold">هشدار!</strong>
          <span className="block sm:inline"> {massage}</span>
          {onClose && (
            <button
              onClick={onClose}
              className="m-0  text-xl font-bold hover:text-gray-700"
            >
              &times; {/* این همون ضربدر × است */}
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default Alert;
