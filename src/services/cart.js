//Quais ações meu carrinho de compras deve ser capaz de realizar?

//casos de uso
/*
->adicionar item no carrinho
->remover um item do carrinho
->remover todos os itens do carrinho
->exibir valor total do carrinho
-<listar itens do carrinho
*/

//->adicionar item no carrinho 
async function addItemToCart(userCart, item) {
    userCart.push(item);
}

//->remover um item do carrinho
async function removeOneItem(userCart, index) {
    if (index < 0 || index >= userCart.length) {
        console.log("Índice inválido");
        return null;
    }

    const item = userCart[index];
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        userCart.splice(index, 1);
    }
}

//->remover todos os itens do carrinho
async function clearCart(userCart) {
    userCart.length = 0;
}

//->exibir valor total do carrinho
async function CartTotal(userCart) {
    const total = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log("\nTotal do carrinho da Shoppee é: R$ " + total.toFixed(2));
}

//->listar itens do carrinho
async function listCartItems(userCart) {
    console.log("Lista de item do carrinho da Shoppee");
    
    userCart.forEach((item) => {
        console.log(`${item.name} - ${item.price} - ${item.quantity} - Subtotal: ${item.subtotal()}`);
    });
}

export {
    addItemToCart,
    removeOneItem,
    clearCart,
    CartTotal,
    listCartItems
}