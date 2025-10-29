export const columns = [
    {
        name: "Leave no",
        selector: (row)=> row.sno
    },
    {
        name: "Employee name",
        selector: (row)=> row.name
    },
    {
        name: "From date",
        selector: (row)=> row.dateFrom
    },
    {
        name: "To date",
        selector: (row)=> row.dateTo
    },
    {
        name: "Leave Type",
        selector: (row)=> row.leaveType
    },
    {
        name: "Description",
        selector: (row)=> row.description
    },
    {
        name: "Status",
        selector: (row)=> row.status
    }
]


