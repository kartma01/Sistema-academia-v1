import rl from "./rl.js";

function cancelarMatricular(Alunos,menuPrincipal){
    rl.question( "Qual CPF deseja cancelar a Matricular? ", (cancelar) => {
        
        //PARA SAIR
        if (cancelar.toLowerCase() === "sair" )
        return menuPrincipal(Alunos)
        
        
        //PEGANDO O CPF
        let cancelamento = Alunos.find(
            Alunos => Alunos.cpf === cancelar
        )

        //VERIFICANDO O CPF CASO NÃO TENHA
        if(!cancelamento || cancelamento.ativo == false){
            console.log("Aluno não encontrado, Por Favor Tente Novamente ou digite 'SAIR'")
            return cancelarMatricular(Alunos,menuPrincipal)
        
        }

        //VERIFICANDO O CPF CASO TENHA
        if(cancelamento){
            console.log("Matrícula cancelada com sucesso")
            cancelamento.ativo = false
            return menuPrincipal(Alunos)
        }
    })
}

export default cancelarMatricular