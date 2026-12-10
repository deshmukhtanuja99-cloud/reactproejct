
import { useState, useEffect } from "react";

function Cruddemo() {

    const [employees, setEmployees] = useState([]);

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [editId, setEditId] = useState(null);

    const [search, setSearch] = useState("");


    // STEP 2: GET API - Display Employees

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/users")

        .then(res => res.json())

        .then(data => {
            setEmployees(data);
        });

    }, []);


    

    const addEmployee = () => {

        const employee = {
            name: name,
            email: email
        };

        fetch("https://jsonplaceholder.typicode.com/users", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)

        })

        .then(res => res.json())

        .then(data => {

            setEmployees([...employees, data]);

            setName("");
            setEmail("");

        });

    };


    

    const deleteEmployee = (id) => {

        fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {

            method: "DELETE"

        })

        .then(res => {

            if (res.ok) {

                setEmployees(
                    employees.filter(emp => emp.id !== id)
                );

            }

        });

    };


   

    const editEmployee = (emp) => {

        setEditId(emp.id);

        setName(emp.name);

        setEmail(emp.email);

    };


  

    const updateEmployee = () => {

        const employee = {
            id: editId,
            name: name,
            email: email
        };

        fetch(`https://jsonplaceholder.typicode.com/users/${editId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)

        })

        .then(res => res.json())

        .then(data => {

            setEmployees(
                employees.map(emp =>
                    emp.id === editId ? data : emp
                )
            );

            setName("");
            setEmail("");
            setEditId(null);

        });

    };


   

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(search.toLowerCase())
    );


    

    return (

        <div style={{ padding: "30px" }}>

            <h1>Employee Management System</h1>

            <input
                type="text"
                placeholder="Enter Employee Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button
                onClick={editId === null ? addEmployee : updateEmployee}
            >
                {editId === null ? "Add Employee" : "Update Employee"}
            </button>

            <hr />

            <input
                type="text"
                placeholder="Search Employee"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <h2>Employee List</h2>

            {filteredEmployees.map(emp => (

                <div key={emp.id}>

                    <h3>{emp.id} - {emp.name}</h3>

                    <p>{emp.email}</p>

                    <button onClick={() => editEmployee(emp)}>
                        Edit
                    </button>

                    <button onClick={() => deleteEmployee(emp.id)}>
                        Delete
                    </button>

                    <hr />

                </div>

            ))}

        </div>

    );

}

export default Cruddemo;
