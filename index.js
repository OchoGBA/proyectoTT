console.log('Inicializando Proyecto');

const args = process.argv.slice(2);

const [method, endpoint, ...params] = args;
//console.log(metodo, endpoint, params);


async function getProducts(endpoint) {
    try {
        const response = await fetch(`https://fakestoreapi.com/${endpoint}`, { method: "GET" });
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        } else {
            console.log('Error en la API:', response.status);
        }

    } catch (error) {
        console.log('Error de conexión:', error.message);

    }
}


async function postProduct(endpoint, product) {
    try {
        const response = await fetch(`https://fakestoreapi.com/${endpoint}`, {
            method: "POST", headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product)
        });
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        } else {
            console.log('Error en la API:', response.status);
        }

    } catch (error) {
        console.log('Error de conexión:', error.message);

    }
}

async function deleteProduct(endpoint) {
    try {
        const response = await fetch(`https://fakestoreapi.com/${endpoint}`, {method: "DELETE"});
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        } else {
            console.log('Error en la API:', response.status);
        }

    } catch (error) {
        console.log('Error de conexión:', error.message);

    }
}


switch (method) {
    case "GET":
        getProducts(endpoint);
        break;
    case "POST":
        const [title, price, category] = params;
        let product = {
            title: title,
            price: Number(price),
            description: "Descripción por defecto",
            image: "https://i.pravatar.cc",
            category: category
        };
        postProduct(endpoint, product);

        break;
    case "DELETE":
        deleteProduct(endpoint);
        break;
    default:
        console.log('Comando no reconocido');
}
