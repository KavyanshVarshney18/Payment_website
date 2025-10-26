export const Balance = ({value}) => {
    return <div className="flex gap-2 p-4">
        <div className="font-bold text-lg">
            Your Balance
        </div>
        <div className="font-medium text-xl">
            ₹{value}
        </div>
    </div>
}