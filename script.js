const produtos = [
    { 
        id: 1, 
        nome: "TECLADO MECANICO GAMER REDRAGON ", 
        preco: 281.81, 
        imagem: "img/teclado.jpeg" 
    },
    { 
        id: 2, 
        nome: "Mouse Logitech G Pro X Superlight 2", 
        preco: 759.90, 
        imagem: "img/mouse.jpeg" 
    },
    { 
        id: 3, 
        nome: "Monitor LG UltraGear 27' 180Hz", 
        preco: 1044.05, 
        imagem: "img/monitor.jpeg" 
    },
    { 
        id: 4, 
        nome: "Headset Gamer Sem Fio Logitech G Astro A50", 
        preco: 2090.00, 
        imagem: "img/headset.jpeg" 
    },
    { 
        id: 5, 
        nome: "Placa de Video MSI RTX 5060 Shadow 2X OC, 8GB, GDDR7-912-V537-037", 
        preco: 2666.66, 
        imagem: "img/placa.jpeg" 
    },
    { 
        id: 6, 
        nome: "CORSAIR VENGEANCE LPX DDR4 RAM 32GB (2x16GB) 3200MHz CL16-20-20-38 1,35V Intel AMD Desktop Computer Memory ", 
        preco: 1899.99, 
        imagem: "img/ram.jpeg"
    }
];

let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function atualizarContador() {
    document.getElementById('cart-count').innerText = carrinho.length;
}

function renderizarProdutos() {
    const grid = document.getElementById('products-grid');
    if (!grid) return; 

    grid.innerHTML = '';
    produtos.forEach(produto => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p class="price">R$ ${produto.preco.toFixed(2)}</p>
                <button class="btn" onclick="adicionarAoCarrinho(${produto.id})">Adicionar ao Carrinho</button>
            </div>
        `;
    });
}

function adicionarAoCarrinho(idProduto) {
    const produto = produtos.find(p => p.id === idProduto);
    carrinho.push(produto);
    localStorage.setItem('carrinho', JSON.stringify(carrinho)); 
    atualizarContador();
    alert(`${produto.nome} foi adicionado ao carrinho!`);
}

function renderizarCarrinho() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    if (!cartItemsContainer) return; 

    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (carrinho.length === 0) {
        cartItemsContainer.innerHTML = '<p>Seu carrinho está vazio.</p>';
    } else {
        carrinho.forEach((item, index) => {
            total += item.preco;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <h4>${item.nome}</h4>
                    <p>R$ ${item.preco.toFixed(2)}</p>
                    <button class="remove-btn" onclick="removerDoCarrinho(${index})">Remover</button>
                </div>
            `;
        });
    }
    
    cartTotalElement.innerText = total.toFixed(2);
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContador();
    renderizarCarrinho();
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Adicione produtos ao carrinho primeiro!");
        return;
    }
    alert("Compra realizada com sucesso! Obrigado pela preferência.");
    carrinho = [];
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContador();
    renderizarCarrinho();
}

document.addEventListener('DOMContentLoaded', () => {
    atualizarContador();
    renderizarProdutos();
    renderizarCarrinho();
});