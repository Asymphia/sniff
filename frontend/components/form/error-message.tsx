const ErrorMessage = ({ error }: { error?: string }) => {
    return error ? (
        <p className="text-sm text-error">
            { error }
        </p>
    ) : null
}

export default ErrorMessage