class Producto {
    #precio
    constructor(id, nombre, precio) {
        this.id = id
        this.nombre = nombre
        this.#precio = precio
    }
    getPrecio() { return this.#precio }
    setPrecio(nuevo) { this.#precio = nuevo }
    costoFinal() {
        console.log("Este método lo implementa cada producto")
    }
    info() {
        return this.id + " - " + this.nombre + " - $" + this.#precio
    }
}

class Fisico extends Producto {
    costoFinal() {
        let total = this.getPrecio() + 5000  
        console.log("Producto físico " + this.nombre + " - Total con envío: $" + total)
        return total
    }
}

class Digital extends Producto {
    costoFinal() {
        let total = this.getPrecio() * 0.9  
        console.log("Producto digital " + this.nombre + " - Total con descuento: $" + total)
        return total
    }
}

let productos = []
let carrito = []

function agregarProducto(p) {
    if (p.getPrecio() <= 0) {
        console.log("Error: el precio debe ser mayor a cero")
        return
    }
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id === p.id) {
            console.log("Error: ya existe producto con id " + p.id)
            return
        }
    }
    productos.push(p)
    console.log("Producto " + p.nombre + " agregado")
}

function agregarAlCarrito(id, cantidad) {
    if (cantidad <= 0) {
        console.log("Error: la cantidad debe ser mayor a cero")
        return
    }
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id === id) {
            carrito.push({ producto: productos[i], cantidad: cantidad })
            console.log(productos[i].nombre + " agregado al carrito")
            return
        }
    }
    console.log("Error: producto con id " + id + " no existe")
}

function quitarDelCarrito(id) {
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].producto.id === id) {
            carrito.splice(i, 1)
            console.log("Producto " + id + " quitado del carrito")
            return
        }
    }
    console.log("Error: producto con id " + id + " no está en el carrito")
}

function totalCarrito() {
    let total = 0
    carrito.forEach(function(item) {
        total = total + item.producto.costoFinal() * item.cantidad
    })
    console.log("TOTAL DEL CARRITO: $" + total)
}

console.log("VÁLIDOS")
let p1 = new Fisico("A1", "Camisa", 50000)
let p2 = new Digital("B1", "Curso online", 80000)
agregarProducto(p1)
agregarProducto(p2)
agregarAlCarrito("A1", 2)
agregarAlCarrito("B1", 1)
totalCarrito()

console.log("ERRORES")
agregarProducto(new Fisico("A1", "Otra camisa", 30000))  
agregarProducto(new Fisico("C1", "Gorra", -5000))         
agregarAlCarrito("Z9", 1)                              
agregarAlCarrito("A1", 0)                                
quitarDelCarrito("Z9")                                  