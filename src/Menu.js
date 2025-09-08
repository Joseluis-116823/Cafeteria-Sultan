
import React, { useState } from 'react';
import './Menu.css'; // Importamos los estilos

function Menu() {
  const [total, setTotal] = useState(0);

  const bebidas = [
    { id: 1, nombre: 'Café Americano', precio: 35 },
    { id: 2, nombre: 'Capuchino', precio: 45 },
    { id: 3, nombre: 'Agua Natural', precio: 20 },
    { id: 4, nombre: 'Agua Mineral', precio: 25 },
    { id: 5, nombre: 'Agua de Piña', precio: 30 },
    { id: 6, nombre: 'Agua de Fresa', precio: 30 },
    { id: 7, nombre: 'Agua de Limón-Hierbabuena', precio: 30 },
    { id: 8, nombre: 'Coca-Cola', precio: 28 },
    { id: 9, nombre: 'Coca-Cola Zero', precio: 28 },
    { id: 10, nombre: 'Sprite', precio: 28 },
    { id: 11, nombre: 'Fanta', precio: 28 },
  ];

  const desayunos = [
    { id: 1, nombre: 'Croissant de mantequilla', precio: 30 },
    { id: 2, nombre: 'Panini de jamón y queso', precio: 55 },
    { id: 3, nombre: 'Sándwich especial 1', precio: 50 },
    { id: 4, nombre: 'Sándwich especial 2', precio: 52 },
  ];

  const comidas = [
    { id: 1, nombre: 'Arrachera', precio: 120 },
    { id: 2, nombre: 'Milanesa de pollo', precio: 95 },
    { id: 3, nombre: 'Enchiladas suizas', precio: 90 },
  ];

  const agregarAlTotal = (precio) => {
    setTotal(total + precio);
  };

  const renderItems = (items) => (
    <ul className="menu-list">
      {items.map((item) => (
        <li key={item.id} className="menu-item">
          <p>{item.nombre} - ${item.precio}</p>
          <button onClick={() => agregarAlTotal(item.precio)}>Agregar</button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="menu-container">
      <h1>Menú de la Cafetería</h1>

      <h2>Bebidas</h2>
      {renderItems(bebidas)}

      <h2>Desayunos</h2>
      {renderItems(desayunos)}

      <h2>Comidas</h2>
      {renderItems(comidas)}

      <h2>Total a pagar: ${total}</h2>
    </div>
  );
}

export default Menu;
