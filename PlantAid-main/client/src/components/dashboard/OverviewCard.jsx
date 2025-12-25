export default function OverviewCard(props) {
    return (
        <div className="border border-gray-200 bg-white p-6 rounded-xl">
            <div className="flex flex-row justify-between items-center">
                <span className="text-gray-600 text-sm">{props.dataName}</span>
                <span className={props.dataColor ? props.dataColor : ""}>{props.dataIcon}</span>
            </div>
            <p className={`mt-8 text-2xl sm:text-4xl ${props.dataColor ? props.dataColor : ""}`}>{props.dataNumber}</p>
        </div>
    )
}