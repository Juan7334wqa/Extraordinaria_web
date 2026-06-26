'use client';

type Params = {
    page: number,
    totalPages: number,
    setPage: React.Dispatch<React.SetStateAction<number>>
}

const Paginator = ({page, totalPages, setPage}: Params) => {

    const getPages = () => {
        const pages = new Set<number>();

        if(page<3){
            for(let i=1; i<=3 && i<=totalPages; i++){
                
                pages.add(i);
            }
        }else if(page >= 3 && page <= totalPages - 3){
        for(let i=page-2; i<=page+2; i++){
                pages.add(i);
            }
        }
        if(page >= totalPages - 2){
            for(let i=Math.max(1, totalPages-3); i<=totalPages; i++){
                pages.add(i);
            }
        }
        

        if(page > 3){
            pages.add(1);
            pages.add(2);
            pages.add(3);
            
        }
        if(page < totalPages - 2){
            pages.add(totalPages);
        }
        if(page > 3 && page < totalPages - 3){
            pages.add(page);
        }
        for(let i=Math.max(1, totalPages-3); i<=totalPages; i++){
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