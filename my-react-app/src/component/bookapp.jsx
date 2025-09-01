import { useEffect, useState } from "react";

const Applibros = () => {
    const [datas, setData] = useState([]);

    useEffect(() => {
        fetch("https://openlibrary.org/search.json?q=a&limit=10")
            .then((res) => res.json())
            .then((data) => setData(data.docs)); 
    }, []);

    const addlist = () => {
       
        alert("Libro agregado a la lista");
    };

    return (
        <>
            <p>Libros</p>
            <ul>
                {datas.map((book, idx) => (
                    <li key={idx}>
                        {book.title} {book.author_name ? `by ${book.author_name.join(", ")}` : ""}
                    </li>
                ))}
            </ul>
            <button onClick={addlist}>Agregar a la lista</button>
        </>
    );
};

export default Applibros;