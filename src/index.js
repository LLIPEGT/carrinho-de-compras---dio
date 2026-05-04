import createItem  from "./services/item.js";
import * as cartService from "./services/cart.js";

const mycart = [];
const mywhishlist = [];

console.log("Bem vindo ao seu carrinho da Shoppee\n");

 const item1 = await createItem("Camiseta", 20.99, 1);
 const item2 = await createItem("Calça", 39.99, 3);

await cartService.addItemToCart(mycart, item1);
await cartService.addItemToCart(mycart, item2);

await cartService.listCartItems(mycart);

await cartService.removeOneItem(mycart, 1);


await cartService.listCartItems(mycart);
 

await cartService.CartTotal(mycart);


