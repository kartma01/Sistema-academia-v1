function promptAluno (id,nome,cpf,idade,plano,vencimento){
   return{
    id ,
    nome ,
    cpf,
    idade ,
    ativo: true,
    plano,
    vencimento ,
    entradasNoMes: 0
   }
}

function adicionarAluno(localDasContas,informacoes){
    localDasContas.push(informacoes)
}

export {promptAluno,adicionarAluno}



