export default function ServerSideCode() {
    const customers = [
        { id: 1, name: "John" },
        { id: 2, name: "Jane" },
        { id: 3, name: "Jack" }
    ]

    return (
        <>
            <ul>
                {customers.map(customer => (
                    <li key={customer.id}>{customer.name}</li>
                ))}
            </ul>
        </>
    );
}
