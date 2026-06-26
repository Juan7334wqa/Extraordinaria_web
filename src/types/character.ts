export type Character = {
    id: string,
    name: string,
    status: string,
    species: string,
    gender: string,
    image: string,
    origin: {
        name: string
    },
    location: {
        name: string
    }
};

export type CharactersResponse = {
    characters: {
        info: {
            count: number,
            pages: number,
            next: number|null,
            prev: number|null
        },
        results: Character[]
    }|null
};

export type CharacterResponse = {
    character: Character|null
};