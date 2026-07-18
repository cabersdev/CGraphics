import { useAppStore } from "../../store/useAppStore"
import { FunctionList } from "./FunctionList"
import { ExpressionList } from "./ExpressionList"

export function ListContainer() {
    const activeList = useAppStore((state) => state.activeList)

    return (
    <div className="flex-1 overflow-y-auto">
        {activeList === 'functions' ? <FunctionList /> : <ExpressionList />}
    </div>
    )
}