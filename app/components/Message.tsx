// Green text for success, red for errors.
const Message = ({ ok, text }: { ok: boolean; text: string }) => (
    <p className={`text-sm ${ok ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
        {text}
    </p>
)

export default Message
