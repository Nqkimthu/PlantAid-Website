export default function Disease(props) {
    const affectedPlantsElements = props.affectedPlants.map(
        (plantName, idx) => <span key={idx} className="rounded-lg px-2 py-1 bg-green-100 text-xs font-medium">{plantName}</span>
    )

    return(
        <div className="border border-gray-200 rounded-2xl p-8 bg-white hover:shadow-xl transition">
            <div className="flex flex-row justify-between items-center">
                <span className={`rounded-xl p-3 ${props.bgColor}`}>
                    <span className={props.textColor}>{props.diseaseIcon}</span>
                </span>
                <span className="border border-gray-200 rounded-lg text-xs font-medium px-2 py-1">{props.diseaseType}</span>
            </div>
            <p className="mt-4 text-lg">{props.diseaseName}</p>
            <p className="mt-4 text-sm text-gray-600">{props.diseaseDescription}</p>
            <p className="mt-4 text-sm text-gray-600">Affects:</p>
            <div className="mt-2 flex flex-row gap-2 text-green-800">
                {affectedPlantsElements}
            </div>
        </div>
    )
}