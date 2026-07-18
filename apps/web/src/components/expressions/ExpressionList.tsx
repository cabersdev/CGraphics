import { Button } from "../ui/button"
import { X } from "lucide-react"
import { useAppStore } from "../../store/useAppStore"


export function ExpressionList() {
    const expressions = useAppStore((state) => state.expressions)
    const removeExpression = useAppStore((state) => state.removeExpression)

    if (expressions.length === 0) {
        return (
            <div className="text-sm text-muted-foreground p-2">
                No expressions added yet
            </div>
        )
    } else {
        return (
            <div className="space-y-1 p2">
                {expressions.map((expr) => (
                    <div
                        key={expr.id}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-muted/50 transition-colors"
                    >
                        <span className="flex-1 font-mono text-sm truncate">
                            { expr.expression } = { expr.result}
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeExpression(expr.id)}
                            className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>

                ))}
            </div>
        )
    }
}