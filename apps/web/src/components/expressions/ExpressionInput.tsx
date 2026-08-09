import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useAppStore } from '../../store/useAppStore';
import { useMathEngine } from '../../hooks/useMathEngine';
import {
    detectPlotMode,
    FUNCTION_KIND_LABELS,
    MATH_SYNTAX,
    type FunctionKind,
} from '../../lib/expression';

const generateColor = () => {
    const hue = Math.floor(Math.random() * 360)
    return `hsl(${hue}, 100%, 50%)`
}

const PLACEHOLDERS: Record<FunctionKind, string> = {
    function: 'x^2  |  Norm(0,1,x)  |  Bin(10,0.5,x)',
    derivative: 'x^3  |  sin(x)',
    sequence: '1/n^2  |  a(n)=(-1)^n/n',
    series: '1/n^2  |  0.5^n',
}

export function ExpressionInput() {
    const [expression, setExpression] = useState('')
    const [kind, setKind] = useState<FunctionKind>('function')
    const { ready, computeScalar } = useMathEngine();

    const addFunction = useAppStore((state) => state.addFunction)
    const addExpression = useAppStore((state) => state.addExpression)
    const setActiveList = useAppStore((state) => state.setActiveList)

    const handleAddFunction = () => {
        setActiveList('functions')
        const trimmed = expression.trim()
        if (trimmed) {
            addFunction({
                expression: trimmed,
                color: generateColor(),
                isVisible: true,
                kind,
                plotMode: detectPlotMode(trimmed, kind),
            })
            setExpression('')
        }
    }

    const handleAddExpression = () => {
        const trimmed = expression.trim()
        setActiveList('expressions')
        if (trimmed && ready) {
            addExpression({
                id: crypto.randomUUID(),
                expression: trimmed,
                result: computeScalar(trimmed),
            })
            setExpression('')
        }
    }

    return (
        <div className="flex flex-col gap-2 p-2 border-b border-border">
            <div className="flex gap-1 flex-wrap">
                {(Object.keys(FUNCTION_KIND_LABELS) as FunctionKind[]).map((k) => (
                    <Button
                        key={k}
                        variant={kind === k ? 'default' : 'outline'}
                        size="sm"
                        className="text-xs h-7"
                        onClick={() => setKind(k)}
                    >
                        {FUNCTION_KIND_LABELS[k]}
                    </Button>
                ))}
            </div>
            <div className="flex gap-2">
                <Input
                    placeholder={PLACEHOLDERS[kind]}
                    value={expression}
                    onChange={(e) => setExpression(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddFunction()}
                    className="flex-1"
                />
                <Button onClick={handleAddFunction}>Add</Button>
                <Button onClick={handleAddExpression}>Calculate</Button>
            </div>
            {kind === 'function' && (
                <p className="text-xs text-muted-foreground">
                    Integrale: Calculate con <code className="font-mono">{MATH_SYNTAX.inputForms.integral}</code>
                </p>
            )}
        </div>
    )
}
