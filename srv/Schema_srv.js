const { getDestination } = require('@sap-cloud-sdk/connectivity');
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

require('dotenv').config();
const fetch = require("node-fetch"); // Asegúrate de usar node-fetch si estás en CAP (Node.js
const https = require('https');

module.exports = async (srv) => {

    const destinationName = 'test'
    const srv_test_v2 = '/odata/v2/Catalog/'

    srv.on('test', async (req) => {
        return 'true 2'
    })

    srv.on('getMateriales', async req => {

        try {
            // Obtener el destino
            const destination = await getDestination({ destinationName: destinationName });

            if (!destination) {
                return req.error(400, `No se pudo obtener el destino HTTP`);
            }

            //hacer peticion
            const response = await executeHttpRequest(destination, {
                method: 'GET',
                url: `${srv_test_v2}Materiales`
            });

            if (!response) {
                throw new Error(`Error: ${response.status} ${response.statusText}`);
            }

            //obtener resultado
            const result = response.data?.d?.results;

            //devolver resultado
            const transformed = result.map(item => ({
                id: item.id,
                descripcion: item.descripcion,
                lista: item.lista,
                precio: item.precio
            }));

            return transformed;

        } catch (err) {
            return req.error(500, `Error al llamar servicio para Destinatarios: ${err.message}`);
        }
    });

    srv.on('getDestinatarios', async req => {

        try {
            // Obtener el destino
            const destination = await getDestination({ destinationName: destinationName });

            if (!destination) {
                return req.error(400, `No se pudo obtener el destino HTTP`);
            }

            //hacer peticion
            const response = await executeHttpRequest(destination, {
                method: 'GET',
                url: `${srv_test_v2}Destinatarios`
            });

            if (!response) {
                throw new Error(`Error: ${response.status} ${response.statusText}`);
            }

            //obtener resultado
            const result = response.data?.d?.results;

            //devolver resultado
            const transformed = result.map(item => ({
                id: item.id,
                descripcion: item.descripcion,
                ciudad: item.ciudad
            }));

            return transformed;

        } catch (err) {
            return req.error(500, `Error al llamar servicio para Destinatarios: ${err.message}`);
        }
    });

    srv.on('getSolicitantes', async req => {

        try {
            // Obtener el destino
            const destination = await getDestination({ destinationName: destinationName });

            if (!destination) {
                return req.error(400, `No se pudo obtener el destino HTTP`);
            }

            //hacer peticion
            const response = await executeHttpRequest(destination, {
                method: 'GET',
                url: `${srv_test_v2}Solicitantes`
            });

            if (!response) {
                throw new Error(`Error: ${response.status} ${response.statusText}`);
            }

            //obtener resultado
            const result = response.data?.d?.results;

            //devolver resultado
            const transformed = result.map(item => ({
                id: item.id,
                descripcion: item.descripcion,
            }));

            return transformed;

        } catch (err) {
            return req.error(500, `Error al llamar servicio para Solicitantes: ${err.message}`);
        }
    });


    srv.on('getSector', async req => {

        try {
            // Obtener el destino
            const destination = await getDestination({ destinationName: destinationName });

            if (!destination) {
                return req.error(400, `No se pudo obtener el destino HTTP`);
            }

            //hacer peticion
            const response = await executeHttpRequest(destination, {
                method: 'GET',
                url: `${srv_test_v2}Sector`
            });

            if (!response) {
                throw new Error(`Error: ${response.status} ${response.statusText}`);
            }

            //obtener resultado
            const result = response.data?.d?.results;

            //devolver resultado
            const transformed = result.map(item => ({
                id: item.id,
                descripcion: item.descripcion,
            }));

            return transformed;

        } catch (err) {
            return req.error(500, `Error al llamar servicio para sectores: ${err.message}`);
        }
    });


    srv.on('getOrgVentas', async req => {

        try {
            // Obtener el destino
            const destination = await getDestination({ destinationName: destinationName });

            if (!destination) {
                return req.error(400, `No se pudo obtener el destino HTTP`);
            }

            //hacer peticion
            const response = await executeHttpRequest(destination, {
                method: 'GET',
                url: `${srv_test_v2}OrgVentas`
            });

            if (!response) {
                throw new Error(`Error: ${response.status} ${response.statusText}`);
            }

            //obtener resultado
            const result = response.data?.d?.results;

            //devolver resultado
            const transformed = result.map(item => ({
                id: item.id,
                descripcion: item.descripcion,
            }));

            return transformed;

        } catch (err) {
            return req.error(500, `Error al llamar servicio para clases de OrgVentas: ${err.message}`);
        }
    });

    srv.on('BPA', async (req) => {

        /*cf create-user-provided-service credentials-pedventa -p '{
        "BPA_API_KEY":"sLDAjesprlMK3L3xxRxrIeXP3so81ecG",
        "BPA_API_URL":"https://spa-api-gateway-bpi-us-prod.cfapps.us10.hana.ondemand.com/public/irpa/runtime/v1/apiTriggers/281fb55b-62ce-4e44-974c-161aec9ea54c/runs%22,
        "BPA_CLIENT_ID":"sb-b1a4ec71-7ff3-407a-9c0c-f10ff49e9969!b588962|xsuaa!b49390",
        "BPA_CLIENT_SECRET":"07c25299-8091-43e5-88c9-4d07f4da3c0a$pkCJcVuWe-B5ZgTAuwK9Ju0qb4Z8CmyveBHZuJQya8g=",
        "BPA_TOKEN_URL":"https://065fffd8trial.authentication.us10.hana.ondemand.com/oauth/token"
        }'*/


        const userProvided = JSON.parse(process.env.VCAP_SERVICES || "{}")["user-provided"];

        if (!userProvided) {
            throw new Error("No se encontraron servicios user-provided");
        }

        const credentialsName = "credentials-pedventa"

        const bpaService = userProvided.find(service => service.name === credentialsName);

        if (!bpaService) {
            throw new Error("No se encontró el servicio " + credentialsName);
        }

        const credentials = bpaService.credentials;

        const clientId = credentials.BPA_CLIENT_ID;
        const clientSecret = credentials.BPA_CLIENT_SECRET;
        const tokenUrl = credentials.BPA_TOKEN_URL;
        const apiUrl = credentials.BPA_API_URL;
        const irpaApiKey = credentials.BPA_API_KEY;

        /*const clientId = "sb-b1a4ec71-7ff3-407a-9c0c-f10ff49e9969!b588962|xsuaa!b49390";
        const clientSecret = "07c25299-8091-43e5-88c9-4d07f4da3c0a$pkCJcVuWe-B5ZgTAuwK9Ju0qb4Z8CmyveBHZuJQya8g=";
        const tokenUrl = "https://065fffd8trial.authentication.us10.hana.ondemand.com/oauth/token";
        const apiUrl = "https://spa-api-gateway-bpi-us-prod.cfapps.us10.hana.ondemand.com/public/irpa/runtime/v1/apiTriggers/281fb55b-62ce-4e44-974c-161aec9ea54c/runs";
        const irpaApiKey = "sLDAjesprlMK3L3xxRxrIeXP3so81ecG";*/

        var datos = req.data.input;
        console.log(datos)

        /*var input_payload = {
            "input": {
                "pedido": {
                    "clasedoc": "",
                    "orgventas": "",
                    "canal": "",
                    "sector": "",
                    "solicitante": "",
                    "destinatario": "",
                    "fecha": "",
                    "condpago": "",
                    "listado": [
                        {
                            "material_id": "",
                            "material_lista": "",
                            "material_desc": "",
                            "cant": 0,
                            "material_precio": "",
                            "centro": ""
                        }
                    ]
                }
            }
        }*/


        //var datos = JSON.stringify(input_payload);
        //console.log(payloadString)
        //datos = '{"input":{"pedido":{"clasedoc":"Z004","orgventas":"CO01","canal":"EI","sector":"BT","solicitante":"100000199","destinatario":"400000562","fecha":"2026-03-27","condpago":"0004","listado":[{"material_id":"300005510","material_lista":"01","material_desc":"","cant":2,"material_precio":"63700","centro":"CO10"}]}}}'
        console.log(datos)
        console.log(typeof datos)
        try {

            // Paso 1: Token
            const tokenResponse = await fetch(tokenUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    grant_type: "client_credentials",
                    client_id: clientId,
                    client_secret: clientSecret
                })
            });

            if (!tokenResponse.ok) {
                throw new Error("Error al obtener token");
            }

            const tokenData = await tokenResponse.json();
            const accessToken = tokenData.access_token;

            // Paso 2: Llamar BPA
            const apiResponse = await fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`,
                    "irpa-api-key": irpaApiKey
                },
                body: datos
            });

            console.log(apiResponse)
            if (!apiResponse.ok) {
                throw new Error(`Error en la integración: ${apiResponse.status} ${apiResponse.statusText} ${apiResponse}`);
            }

            // AQUÍ ESTÁ LO QUE NECESITAS
            const responseBody = await apiResponse.json();

            console.log("Respuesta BPA:", responseBody);

            return responseBody;

        } catch (error) {
            console.log(`Error en la integración: ${error}`);
            throw new Error(`Error en la integración: ${error}`);
        }
    });
}