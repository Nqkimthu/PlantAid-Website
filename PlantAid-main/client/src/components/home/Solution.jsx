export default function Solution(props) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 border border-gray-200 bg-white py-8 px-4 rounded-2xl">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
                {props.solutionIcon}
            </div>
            <p className="text-center text-lg">{props.solutionName}</p>
            <span className="text-center text-sm text-gray-600">{props.solutionDescription}</span>
        </div>
    )
}