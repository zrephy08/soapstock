$(document).ready(function() {
    let customerId = null; 

    $('#log-table').DataTable({
        "responsive": true,
        "pageLength": 5,
        "searching": true,
        "lengthChange": false,
        "ordering": true,
        "language": {
            "info": "",  
            "infoEmpty": "", 
            "infoFiltered": ""  
        },
        "ajax": {
            "url": "/laundry/back-end/fetch-log.php", 
            "type": "GET",
            "dataSrc": "data", 
            "error": function(xhr, error, code) {
                console.error("DataTables error: ", error, xhr.responseText);
            }
        },
        "columns": [
            { "data": "log_id" },
            { "data": "user_id" },
            { "data": "act" },
            { "data": "date" }
        ]
    });
});