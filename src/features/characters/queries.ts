import { gql } from "@apollo/client";

export const GET_CHARACTERS = gql`
    query GetCharacters($page: Int, $name: String, $status: String, $gender: String) {
        characters(page: $page, filter: {
            name: $name,
            status: $status,
            gender: $gender
        }) {
            info {
                count
                pages
                next
                prev
            }
            results {
                id
                name
                status
                gender
                image
            }
        }
    }
`;

export const GET_CHARACTER_BY_ID = gql`
    query GetCharacterById($id: ID!) {
        character(id: $id) {
            id
            name
            status
            species
            gender
            image
            origin {
                name
            }
            location {
                name
            }
        }
    }
`;