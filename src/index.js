import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";


const myCart = [];
const myWhishList = [];


console.log("\n Bem Vindo ao seu Carrinho da Shopee!")

const item1 = await createItem("Hotwheels Ferrari", 20.99, 1);
const item2 = await createItem("Hotwheels Lamborghine", 39.99, 3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2)

await cartService.displayCart(myCart);


//await cartService.deleteItem(myCart, item2.name);
//await cartService.deleteItem(myCart, item1.name);

console.log("\n Total do seu Carrinho da Shopee é:");
await cartService.calculateTotal(myCart);