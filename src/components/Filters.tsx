'use client';

type Params = {
    status: string,
    gender: string,
    inputName: string,
    setInputName: React.Dispatch<React.SetStateAction<string>>,
    changeStatus: () => void,
    changeGender: () => void,
    searchName: () => void
}

const Filters = ({status, gender, inputName, setInputName, changeStatus, changeGender, searchName}: Params) => {
    return(
        <div className="filters">
            <button onClick={()=>{changeStatus()}}>Estado: {status}</button>
            <button onClick={()=>{changeGender()}}>Género: {gender}</button>
            <div className="nameFilter">
                <input value={inputName} placeholder="Nombre del personaje" onChange={e=>setInputName(e.target.value)} onKeyDown={e=>{if(e.key === "Enter"){searchName()}}}/>
                <button onClick={()=>{searchName()}}>Buscar</button>
            </div>
        </div>
    )
};

export default Filters;