let cart=[],total=0;

function addToCart(p,pr){
    cart.push({p,pr});
    total+=pr;
    displayCart();
}

function clearCart(){
    cart=[];
    total=0;
    displayCart();
}