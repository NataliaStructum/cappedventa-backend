service cappedventa {
    function test() returns String;

    function getOrgVentas() returns array of {
        id: String;
        descripcion: String;
    };

    function getSector() returns array of {
        id: String;
        descripcion: String;
    };

    function getSolicitantes() returns array of {
        id: String;
        descripcion: String;
    };

    function getDestinatarios() returns array of {
        id: String;
        descripcion: String;
        ciudad: String;
    };

    function getMateriales() returns array of {
        id: String;
        descripcion: String;
        lista: String;
        precio: Integer;
    };

    function BPA(input : String) returns String;
    
}
