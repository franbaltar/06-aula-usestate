import { useState } from "react";

const MyInput = () => {

    const [text, setText] = useState('');

    return (
        <>
            <input
                type="text"
                placeholder="Digite algo..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <p>Valor digitado: {text}</p>

            <button onClick={() => setText('')}>Limpar</button>
        </>
    );
};

export default MyInput;