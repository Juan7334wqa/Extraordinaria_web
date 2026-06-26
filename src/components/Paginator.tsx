'use client';

type Params = {
    page: number,
    totalPages: number,
    setPage: React.Dispatch<React.SetStateAction<number>>
}

const Paginator = ({page, totalPages, setPage}: Params) => {

    const getPages = () => {
        const pages = new Set<number>();

        for(let i=1; i<=3 && i<=totalPages; i++){
            pages.add(i);
        }

        pages.add(page);

        for(let i=Math.max(1, totalPages-2); i<=totalPages; i++){
            pages.add(i);
        }

        return Array.from(pages).sort((a,b)=>a-b);
    };

    return(
        <div className="paginator">
            <button disabled={page === 1} onClick={()=>{setPage(page-1)}}>Anterior</button>
            {getPages().map(e=><button className={e === page ? "selectedPage" : ""} onClick={()=>{setPage(e)}} key={e}>{e}</button>)}
            <button disabled={page === totalPages} onClick={()=>{setPage(page+1)}}>Siguiente</button>
        </div>
    )
};

export default Paginator;