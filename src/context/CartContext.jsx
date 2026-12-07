import {createContext,useContext,useEffect,useMemo,useState} from "react";
const CartContext=createContext(null);
function readCart(){try{const data=JSON.parse(localStorage.getItem("shopease-cart")||"[]");return Array.isArray(data)?data:[]}catch{return []}}
export function CartProvider({children}) {
 const [cartItems,setCartItems]=useState(readCart);
 useEffect(()=>localStorage.setItem("shopease-cart",JSON.stringify(cartItems)),[cartItems]);
 function addToCart(product){setCartItems(items=>{const found=items.find(x=>x.id===product.id);return found?items.map(x=>x.id===product.id?{...x,quantity:x.quantity+1}:x):[...items,{...product,quantity:1}]})}
 function removeFromCart(id){setCartItems(items=>items.filter(x=>x.id!==id))}
 function updateQuantity(id,quantity){if(quantity<1){removeFromCart(id);return}setCartItems(items=>items.map(x=>x.id===id?{...x,quantity}:x))}
 const cartCount=useMemo(()=>cartItems.reduce((n,x)=>n+x.quantity,0),[cartItems]);
 const cartTotal=useMemo(()=>cartItems.reduce((n,x)=>n+x.price*x.quantity,0),[cartItems]);
 return <CartContext.Provider value={{cartItems,cartCount,cartTotal,addToCart,removeFromCart,updateQuantity}}>{children}</CartContext.Provider>
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be inside CartProvider");return value}