import { ExpressionInput } from "../expressions/ExpressionInput";
import { ListContainer } from "../expressions/ListContainer";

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
            <ListContainer />
            
        </div>
    )
}

export default Sidebar;