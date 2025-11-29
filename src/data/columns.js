export const columns = [
    {   id: 'name',
        title: 'Name', 
        type: 'string',
        ordinalNo: 1 
    },
    {
        id: 'age',
        title: 'Age',
        type: 'number',
        ordinalNo: 2
    },
    {
        id: 'isActive',
        title: 'Active',
        type: 'boolean',
        ordinalNo: 3
    },
    {
        id: "role",
        title: "Role",
        type: "select",
        ordinalNo: 4,
        options: ["Junior", "Mid", "Senior"]
    }   
];