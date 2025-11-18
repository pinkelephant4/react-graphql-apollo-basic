import "./App.css";
import { gql } from "@apollo/client";
import {
    useQuery,
    useMutation,
} from "@apollo/client/react";
import { useState } from "react";

const GET_USERS = gql`
    query GetUsers {
        getUsers {
            id
            name
            age
            isMarried
        }
    }
`;
const GET_USERS_BY_ID = gql`
    query GetUserById($id: ID!) {
        getUserById(id: $id) {
            id
            name
            age
            isMarried
        }
    }
`;

const CREATE_USER = gql`
    mutation CreateUser(
        $name: String!
        $age: Int!
        $isMarried: Boolean!
    ) {
        createUser(
            name: $name
            age: $age
            isMarried: $isMarried
        ) {
            name
        }
    }
`;

function App() {
    const [newUser, setNewUser] = useState({
        name: "",
        age: -1,
        isMarried: false,
    });
    const {
        data: getUsersData,
        error: getUsersError,
        loading: getUsersLoading,
    } = useQuery(GET_USERS);
    const {
        data: getUserByIdData,
        error: getUserByIdError,
        loading: getUserByIdLoading,
    } = useQuery(GET_USERS_BY_ID, {
        variables: { id: "2" },
    });
    const [createUser] = useMutation(CREATE_USER);

    if (getUsersLoading) return <p>Loading...</p>;
    if (getUsersError) return <p>Error: {error.message}</p>;

    const handleNameChange = (e) => {
        setNewUser((prev) => {
            return { ...prev, name: e.target.value };
        });
    };
    const handleAgeChange = (e) => {        
        setNewUser((prev) => {
            return { ...prev, age: e.target.value };
        });
    };
    const handleCreateUser = async () => {
        createUser({
            variables: {
                name: newUser.name,
                age: Number(newUser.age),
                isMarried: newUser.isMarried,
            },
        });
    };
    return (
        <>
            <div>
                <input
                    type="text"
                    name="name"
                    id=""
                    placeholder="Name"
                    onChange={handleNameChange}
                />{" "}
                <br />
                <input
                    type="number"
                    name="age"
                    id=""
                    placeholder="Age"
                    onChange={handleAgeChange}
                />{" "}
                <br />
                <p>
                    Marital Status:
                    <label htmlFor="single">
                        <input
                            type="radio"
                            name="isMarried"
                            id="single"
                            value="single"
                            checked={!newUser.isMarried}
                            onChange={(e) => {
                                setNewUser((prev) => {
                                    return {
                                        ...prev,
                                        isMarried: false,
                                    };
                                });
                            }}
                        />
                        Single
                    </label>
                    <label htmlFor="married">
                        <input
                            type="radio"
                            name="isMarried"
                            id="married"
                            value="married"
                            checked={newUser.isMarried}
                            onChange={(e) => {
                                setNewUser((prev) => {
                                    return {
                                        ...prev,
                                        isMarried: true,
                                    };
                                });
                            }}
                        />
                        Married
                    </label>
                </p>
                <button onClick={handleCreateUser}>
                    Submit
                </button>
            </div>
            <div>
                {getUserByIdLoading ? (
                    "Loading..."
                ) : (
                    <>
                        <h1>Chosen User:</h1>
                        {`${getUserByIdData.getUserById.name},  
                        ${getUserByIdData.getUserById.age}`}
                    </>
                )}
            </div>
            <h1>Users</h1>
            <div>
                {getUsersData.getUsers.map((user) => {
                    return (
                        <p key={user.id}>
                            {`${user.id}. 
                            ${user.name}, 
                            ${user.age}, 
                            ${
                                user.isMarried
                                    ? "Married"
                                    : "Single"
                            }`}
                        </p>
                    );
                })}
            </div>
        </>
    );
}

export default App;
