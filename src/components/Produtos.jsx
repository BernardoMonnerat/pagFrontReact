import React, { useState } from 'react';

function Produtos({ nome, preco, imagem, descricao }){

    return(
        <div>
            <li>
               <img src={imagem} alt={nome} style={{ width: '150px' }} />
                <h3>{nome}</h3>
                <p>R$ {preco}</p>
                <p>{descricao}</p>
                <button>remover produto</button>
            </li>
        </div>
    
    )
}

export default Produtos