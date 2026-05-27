const estoque = [
    {
        id: 1,
        nomeProduto: 'Arroz 6kg',
        estoque: 2
    },
    {
        id: 2,
        nomeProduto: 'Feijão 1kg',
        estoque: 4
    },
];

let nextId = 3;

function listarEstoque (){
    const tabelaEstoque = document.getElementById('corpoTabela');
    tabelaEstoque.innerHTML = '';

    for(let p of estoque){
        const novaLinha = document.createElement('tr');
        novaLinha.innerHTML = `
            <td>${p.id}</td>
            <td>${p.nomeProduto}</td>
            <td>${p.estoque}</td>
        `;

        tabelaEstoque.append(novaLinha);
    };
}

function removerEstoque(id, qtd){
    for(let i = 0; i < estoque.length; i++){
        if(estoque[i].id == id){
            estoque[i].estoque -= qtd;
        }
    }
}

function aumentarEstoque(id, qtd){
    for(let i = 0; i < estoque.length; i++){
        if(estoque[i].id == id){
            estoque[i].estoque += qtd;
        }
    }
}

window.onload = function() {
    listarEstoque();
    const btnSalvarProduto = document.getElementById('btnSalvar');
    const btnConfirmar = document.getElementById('btnConfirmar');

    btnConfirmar.addEventListener('click', () => {
        const idProduto = document.getElementById('idProduto').value;
        const quantidade = parseInt(document.getElementById('qtdAdicionar').value);
        
        const opcAdicionar = document.getElementById('opcAdicionar').checked;
        const opcRemover = document.getElementById('opcRemover').checked;

        if (opcAdicionar) {
            aumentarEstoque(idProduto, quantidade);
        } else if (opcRemover) {
            removerEstoque(idProduto, quantidade);
        }
        listarEstoque();
    })

    btnSalvarProduto.addEventListener('click', () => {
        const nomeProduto = document.getElementById('nomeProduto');
        const qtdEstoque = document.getElementById('qtdEstoque');

        estoque.push(
            {
                id: nextId,
                nomeProduto: nomeProduto.value,
                estoque: qtdEstoque.value
            }
        );
        nextId++;
        nomeProduto.value = '';
        qtdEstoque.value = '';

        listarEstoque();
    })


}