function buttonClick() {
    console.log("Button clicked!");
}

function mouseEnter() {
    console.log("Mouse entered!");
    setTimeout(() => {
        document.getElementById('btn').style.backgroundColor = 'blue';
    }, 1000);
}

//setTimeout applies a delay feature on mouseEnter 

function mouseLeave() {
    console.log("Mouse left!");
    document.getElementById('btn').style.backgroundColor = 'lightgray';
}


const products = [
    {id: 1, name: 'Wireless Headphones', price: 10.99},
    {id: 1, name: 'IPhone 15', price: 700.99},
    {id: 1, name: 'Smart Watch', price: 10.99},
    {id: 1, name: 'Laptop Stand', price: 19.99}
];


