'use client';
import { GET_CHARACTER_BY_ID } from "@/features/characters/queries";
import { client } from "@/lib/api/gqlClient";
import { Character, CharacterResponse } from "@/types";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const CharacterDetail = () => {

    const { id } = useParams();
    const router = useRouter();

    const [personaje, setPersonaje] = useState<Character|null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(()=>{
        setLoading(true);
        setError("");

        client.query<CharacterResponse>({
            query: GET_CHARACTER_BY_ID,
            variables: {
                id: String(id)
            },
            fetchPolicy: "network-only"
        }).then(res=>{
            if(res.data){
                setPersonaje(res.data.character);
            }
        }).catch(()=>{
            setError("No se ha podido cargar el personaje");
        }).finally(()=>{
            setLoading(false);
        })
    },[id]);

    return(
        <main className="detailPage">
            <button onClick={()=>{router.back()}}>Volver</button>
            {loading && <h1>Cargando...</h1>}
            {!loading && error && <h1>{error}</h1>}
            {!loading && !error && !personaje && <h1>El personaje no existe</h1>}
            {personaje &&
            <div className="detailCard">
                <img src={personaje.image} alt={personaje.name}/>
                <h1>{personaje.name}</h1>
                <p>ID: {personaje.id}</p>
                <p>Género: {personaje.gender}</p>
                <p>Estado: {personaje.status}</p>
                <p>Especie: {personaje.species}</p>
                <p>Origen: {personaje.origin.name}</p>
                <p>Location: {personaje.location.name}</p>
            </div>}
        </main>
    )
};

export default CharacterDetail;