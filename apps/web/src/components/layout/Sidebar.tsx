import { ExpressionInput } from "../expressions/ExpressionInput";
import { ExpressionList } from "../expressions/ExpressionList";

function Sidebar() {
    return (
        <div className="w-80 flex flex-col border-r bg-background">
            <div className="p-3 border-b">
                <h2 className="font-semibold text-lg">Functions</h2>
                <p className="text-sm text-muted-foreground">
                    Insert functions in x
                </p>
            </div>
            <ExpressionInput />
            <div className="flex-1 overflow-y-auto">
                <ExpressionList />
            </div>
            
        </div>
    )
}

export default Sidebar;