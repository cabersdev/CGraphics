import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useAppStore } from '../../store/useAppStore';
import { useMathEngine } from '../../hooks/useMathEngine';

// Generate a random color in HSL format
const generateColor = () => {
    const hue = Math.floor(Math.random() * 360)
    return `hsl(${hue}, 100%, 50%)`
}

export function ExpressionInput() {
    const [expression, setExpression] = useState('')
    const { ready, computeExpression } = useMathEngine();

    const addFunction = useAppStore((state) => state.addFunction)
    const addExpression = useAppStore((state) => state.addExpression)
    const setActiveList = useAppStore((state) => state.setActiveList)

    const handleAddFunction = () => {
        setActiveList('functions')
        const trimmed = expression.trim()
        if (trimmed) {
            addFunction({
                id: crypto.randomUUID(),
                expression: trimmed,
                color: generateColor(),
                isVisible: true,
            })
            setExpression('')
        } else {
            return
        }
    }

    const handleAddExpression = () => {
        const trimmed = expression.trim()
        setActiveList('expressions')
        if (trimmed && ready) {
            addExpression({
                id: crypto.randomUUID(),
                expression: trimmed,
                result: computeExpression(trimmed),
            })
            setExpression('')
        } else {
            return
        }
    }

    return (
        <div className="flex gap-2 p-2 border-b border-border">
            <Input 
                placeholder="f(x) = ..."
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddFunction()}
                className="flex-1"
            />
            <Button onClick={handleAddFunction}>Add</Button>
            <Button onClick={handleAddExpression}>Calculate</Button>
        </div>
    )
}