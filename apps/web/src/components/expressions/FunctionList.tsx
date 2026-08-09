import { Switch } from "../ui/switch"
import { Button } from "../ui/button"
import { X } from "lucide-react"
import { useAppStore } from "../../store/useAppStore"
import { FUNCTION_KIND_LABELS } from "../../lib/expression"


export function FunctionList() {
    const functions = useAppStore((state) => state.functions)
    const toggleVisibility = useAppStore((state) => state.toggleVisibility)
    const removeFunction = useAppStore((state) => state.removeFunction)


    if (functions.length === 0) {
        return (
            <div className="text-sm text-muted-foreground p-2">
                No functions added yet
            </div>
        )
    } else {

        return (
            <div className="space-y-1 p2">
                {functions.map((fn) => (
                    <div
                        key={fn.id}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-muted/50 transition-colors"
                    >
                        <div 
                            className="w-3.5 h-3.5 rounded-full flex-shrink-0 border border-border/50"
                            style={{ backgroundColor: fn.color }}
                        />
                        <span className="flex-1 font-mono text-sm truncate">
                            <span className="text-xs text-muted-foreground mr-1">
                                [{FUNCTION_KIND_LABELS[fn.kind ?? 'function']}]
                            </span>
                            {fn.expression}
                            {fn.plotMode === 'discrete' && fn.kind === 'function' && (
                                <span className="ml-1 text-xs text-muted-foreground">(PMF)</span>
                            )}
                        </span>
                        <Switch
                            checked={fn.isVisible}
                            onCheckedChange={() => toggleVisibility(fn.id)}
                            className="data-[state=checked]:bg-primary"
                        />
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFunction(fn.id)}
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