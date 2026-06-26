'use client';
import { GET_CHARACTERS } from "@/features/characters/queries";
import { client } from "@/lib/api/gqlClient";
import { Character, CharactersResponse } from "@/types";
import { useEffect, useState } from "react";
import CharacterCard from "@/components/CharacterCard";
import Filters from "@/components/Filters";
import Paginator from "@/components/Paginator";
import "./page.css";

const Home = () => {

    const statusOptions = ["Dead", "Alive", "unknown"];
    const genderOptions = ["Female", "Male", "Genderless", "unknown"];

    const [characters, setCharacters] = useState<Character[]>([]);
    const [page, setPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [status, setStatus] = useState<string>("Dead");
    const [gender, setGender] = useState<string>("Female");
    const [inputName, setInputName] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(()=>{
        setLoading(true);
        setError("");

        client.query<CharactersResponse>({
            query: GET_CHARACTERS,
            variables: {
                page: page,
                name: name,
                status: status,
                gender: gender
            },
            fetchPolicy: "network-only"
        }).then(res=>{
             const start = page%2 === 1 ? 0 : 10;
            if(res.data && res.data.characters){
                setCharacters(res.data.characters.results.slice(start, start+20));
                setTotalPages(Math.ceil(res.data.characters.info.count/20));
            }else{
                setCharacters([]);
                setTotalPages(1);
            }
        }).catch(()=>{
            setCharacters([]);
            setTotalPages(1);
            setError("No se han podido cargar los personajes");
        }).finally(()=>{
            setLoading(false);
        })
    },[page, status, gender, name]);

    const changeStatus = () => {
        const index = statusOptions.indexOf(status);
        setStatus(statusOptions[(index+1)%statusOptions.length]);
        setPage(1);
    };

    const changeGender = () => {
        const index = genderOptions.indexOf(gender);
        setGender(genderOptions[(index+1)%genderOptions.length]);
        setPage(1);
    };

    const searchName = () => {
        setName(inputName);
        setPage(1);
    };

    return(
        <main className="mainContainer">
            <h1>Ricardo y Mortirio</h1>
            <Filters status={status} gender={gender} inputName={inputName} setInputName={setInputName} changeStatus={changeStatus} changeGender={changeGender} searchName={searchName}/>
            {loading && <h2>Cargando...</h2>}
            {!loading && error && <h2>{error}</h2>}
            {!loading && !error && characters.length === 0 && <h2>No existen resultados</h2>}
            <div className="charactersList">
                {characters.map(e=><CharacterCard personaje={e} key={e.id}/>)}
            </div>
            {!loading && !error && characters.length > 0 && <Paginator page={page} totalPages={totalPages} setPage={setPage}/>}
        </main>
    )
};

export default Home;