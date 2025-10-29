export const columns = [
    {
        name: "Salary no",
        selector: (row)=> row.sno
    },
    {
        name: "Employee name",
        selector: (row)=> row.name
    },
    {
        name: "Department",
        selector: (row)=> row.department
    },
    {
        name: "Date",
        selector: (row)=> row.date
    },
    {
        name: "Salary",
        selector: (row)=> row.salary
    },
    {
        name: "Bonus",
        selector: (row)=> row.bonus
    },
    {
        name: "Deduction",
        selector: (row)=> row.deduction
    },
    {
        name: "Total",
        selector: (row)=> row.total
    }
]