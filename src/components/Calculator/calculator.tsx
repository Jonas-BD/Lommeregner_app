import { useReducer } from "react";
import style from "./calculator.module.scss";
import { calculatorReducer, initialState } from "../../recucers/calculatorReducer";

export function Calculator() {
    const [state, dispatch] = useReducer(calculatorReducer, initialState)

    const addDigit = (digit: string) => {
        dispatch({ type: "ADD", payload: digit })
    }

    return (
        <div className={style.calculator}>
            <div className={style.display}>{state.display}</div>

            <div className={style.buttons}>
                <button className={style.function} onClick={() => dispatch({ type: "CLEAR" })}>AC</button>
                <button className={style.function} onClick={() => dispatch({ type: "DELETE" })}>⌫</button>
                <button style={{visibility: "hidden"}}></button>
                <button className={style.operator} onClick={() => dispatch({ type: "OPERATOR", payload: "/" })}>÷</button>

                <button onClick={() => addDigit("7")}>7</button>
                <button onClick={() => addDigit("8")}>8</button>
                <button onClick={() => addDigit("9")}>9</button>
                <button className={style.operator} onClick={() => dispatch({ type: "OPERATOR", payload: "*" })}>×</button>

                <button onClick={() => addDigit("4")}>4</button>
                <button onClick={() => addDigit("5")}>5</button>
                <button onClick={() => addDigit("6")}>6</button>
                <button className={style.operator} onClick={() => dispatch({ type: "OPERATOR", payload: "-" })}>−</button>

                <button onClick={() => addDigit("1")}>1</button>
                <button onClick={() => addDigit("2")}>2</button>
                <button onClick={() => addDigit("3")}>3</button>
                <button className={style.operator} onClick={() => dispatch({ type: "OPERATOR", payload: "+" })}>+</button>

                <button className={style.zero} onClick={() => addDigit("0")}>0</button>
                <button onClick={() => addDigit(".")}>.</button>
                <button className={style.operator} onClick={() => dispatch({ type: "CALCULATE" })}>=</button>
            </div>
        </div>
    )
}