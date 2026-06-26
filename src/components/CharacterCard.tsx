'use client';
import { Character } from "@/types";
import Link from "next/link";

type Params = {
    personaje: Character
}

const CharacterCard = ({personaje}: Params) => {
    return(
        <Link href={`/character/${personaje.id}`}>
            <div className="characterCard">
                <img src={personaje.image} alt={personaje.name}/>
                <div>
                    <h2>{personaje.name}</h2>
                    <p>Estado: {personaje.status}</p>
                    <p>Género: {personaje.gender}</p>
                </div>
            </div>
        </Link>
    )
};

export default CharacterCard;