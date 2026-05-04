//CASOS DE USO DOS ITENS

/*
-> Criar um item
*/

async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity,
    }
}

export default createItem;
