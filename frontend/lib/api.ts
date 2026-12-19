export class ApiError extends Error {
    constructor(public status: number, message: string, public details?: unknown) {
        super(message)
    }
}

const extractMessage = (data: unknown): string | undefined => {
    if (data && typeof data === "object" && "message" in data) {
        const message = (data as { message: unknown }).message

        if (Array.isArray(message)) {
            return message.join(", ")
        }

        if (typeof message === "string") {
            return message
        }
    }
}

type Options = Omit<RequestInit, "body"> & { body?: unknown }

export const api = async <T = unknown>(path: string, { body, headers, ...init }: Options = {}): Promise<T> => {
    const res = await fetch(`/backend${ path }`, {
        ...init,
        credentials: "include",
        headers: { "Content-Type": "application/json", ...headers },
        body: body === undefined ? undefined : JSON.stringify(body)
    })

    const data = await res.json().catch(() => null)

    if(!res.ok) {
        throw new ApiError(res.status, extractMessage(data) ?? res.statusText, data)
    }

    return data as T
}