import { categories } from "../data/categories";
import { useState } from "react";

export default function Form() {

    const [category, setCategory] = useState()

    return (
        <form className="space-y-5 bg-white shadow p-10 rounded-lg">
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="" className="font-bold ">Categoria</label >
                <select className="border border-slate-300 p-2 ronded-lg w-full bg-white" id="category" >
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="actividy" className="font-bold ">Actividad:</label >
                <input
                    id="activity"
                    type="text"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Ej. Comida, Juego de naranja, Ensalafa, PEsas, Bicicleta"
                >
                </input>
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="actividy" className="font-bold ">Calorias:</label >
                <input
                    id="calories"
                    type="number"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Calorias. ej. 300 500"
                >

                </input>
            </div>
            <input
                type="submit"
                className="bg-gray-800 cursos-pointer hover:bg-gray-900 w-full p-2 font-bold uppercase text-white "
                value="Gardar comida / Exercicio"
            />


        </form>
    )
}
