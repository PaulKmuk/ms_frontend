type LoaderProps = {
    message: string;
}

function Loader({ message }: LoaderProps) {
    return (
        <div className="w-full flex items-center justify-center gap-3 text-sm text-gray-100">
            <div className="h-5 w-5 rounded-full border-2 border-gray-300 border-t-transparent animate-spin" />
            <span>{message}</span>
        </div>
    )
}

export default Loader;