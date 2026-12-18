class ProductoMenu {
    #precio
    constructor(nombre, precio, disponible) {
        this.nombre = nombre
        this.#precio = precio
        this.disponible = disponible
    }
    getPrecio() { return this.#precio }
    setPrecio(nuevo) { this.#precio = nuevo }
    precioFinal() {
        console.log("Este método lo implementa cada categoría")
    }
}

class Plato extends ProductoMenu {
    precioFinal(adicional) {
        let total = this.getPrecio() + adicional
        console.log("Plato " + this.nombre + " - Total: $" + total)
        return total
    }
}

class Bebida extends ProductoMenu {
    precioFinal(adicional) {
        let total = this.getPrecio() + adicional
        console.log("Bebida " + this.nombre + " - Total: $" + total)
        return total
    }
}

let menu = []
let pedido = []

function agregarAlMenu(p) {
    if (p.getPrecio() <= 0) {
        console.log("Error: el precio debe ser mayor a cero")
        return
    }
    for (let i = 0; i < menu.length; i++) {
        if (menu[i].nombre === p.nombre) {
            console.log("Error: ya existe producto " + p.nombre + " en el menú")
            return
        }
    }
    menu.push(p)
    console.log("Producto " + p.nombre + " agregado al menú")
}

function pedir(nombre, cantidad, adicional) {
    if (cantidad <= 0) {
        console.log("Error: la cantidad debe ser mayor a cero")
        return
    }
    for (let i = 0; i < menu.length; i++) {
        if (menu[i].nombre === nombre) {
            if (menu[i].disponible === false) {
                console.log("Error: el producto " + nombre + " está agotado")
                return
            }
            let total = menu[i].precioFinal(adicional) * cantidad
            pedido.push({ nombre: nombre, cantidad: cantidad, total: total })
            console.log("Pedido agregado: " + nombre + " x" + cantidad)
            return
        }
    }
    console.log("Error: el producto " + nombre + " no existe en el menú")
}

function totalPedido() {
    if (pedido.length === 0) {
        console.log("Error: el pedido está vacío")
        return
    }
    let total = 0
    pedido.forEach(function(item) {
        total = total + item.total
    })
    console.log("TOTAL DEL PEDIDO: $" + total)
}

console.log("VÁLIDOS")
let plato1 = new Plato("Bandeja paisa", 25000, true)
let bebida1 = new Bebida("Jugo natural", 8000, true)
agregarAlMenu(plato1)
agregarAlMenu(bebida1)
pedir("Bandeja paisa", 2, 3000)
pedir("Jugo natural", 1, 0)
totalPedido()

console.log("ERRORES")
agregarAlMenu(new Plato("Bandeja paisa", 20000, true))  
agregarAlMenu(new Plato("Sopa", -5000, true))           
pedir("Pizza", 1, 0)                                   
pedir("Jugo natural", 0, 0)                              
let agotado = new Bebida("Gaseosa", 5000, false)
agregarAlMenu(agotado)
pedir("Gaseosa", 1, 0)                            