export type Operator = '+' | '-' | '*' | '/'

export interface CalculatorState {
    currentValue: string
    previousValue: number | null
    operator: Operator | null
    display: string
}

export type CalculatorAction =
    | { type: "ADD"; payload: string }
    | { type: "OPERATOR"; payload: Operator }
    | { type: "CALCULATE" }
    | { type: "CLEAR" }
    | { type: "DELETE"}

export const initialState: CalculatorState = {
    currentValue: '',
    previousValue: null,
    operator: null,
    display: '0',
}

export function calculatorReducer(
    state: CalculatorState,
    action: CalculatorAction
): CalculatorState {
    switch (action.type) {
        case "ADD": {
            const newValue = state.currentValue + action.payload
            return {
                ...state,
                currentValue: newValue,
                display: state.operator
                    ? `${state.previousValue} ${state.operator} ${newValue}`
                    : newValue,
            }
        }
        case "OPERATOR": 
            return {
                ...state,
                operator: action.payload,
                previousValue: parseFloat(state.currentValue),
                currentValue: '',
                display: `${state.currentValue} ${action.payload}`,
            }
        case "CALCULATE": {
            if (state.previousValue === null || state.operator === null) {
                return state
            }
            const current = parseFloat(state.currentValue)
            let result: number
            switch (state.operator) {
                case '+':
                    result = state.previousValue + current
                    break
                case '-':
                    result = state.previousValue - current
                    break
                case '*':
                    result = state.previousValue * current
                    break
                case '/':
                    result = state.previousValue / current
                    break
                default:
                    return state
            }
            return {
                ...state,
                currentValue: result.toString(),
                previousValue: null,
                operator: null,
                display: result.toString(),
            }
        }
        case "CLEAR":
            return initialState
        case "DELETE": {
            if (state.currentValue.length > 0) {
                const newValue = state.currentValue.slice(0, -1)
                return {
                    ...state,
                    currentValue: newValue,
                    display: state.operator
                        ? `${state.previousValue} ${state.operator} ${newValue}`
                        : newValue || '0',
                }
            }

            return state
        }
        default:
            return state
    }
}