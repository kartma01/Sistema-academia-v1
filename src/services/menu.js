import rl from "./rl.js";
import cadastroAlunos from "./cadastraAlunos.js";
import cancelarMatricular from "./cancelarMatricular.js"

console.log("Bem Vindo a  Academia Bem Estar! Qual das opções o senhor deseja?")

function menuPrincipal(alunos){
    
    rl.question(" 1 - Cadastra aluno.\n 2 - Listar de Alunos Ativos\n 3 - Cancelar matrícula\n 4 - Registrar entrada\n OPÇÃO ESCOLHIDA: ", (opcao) => {
    
        opcao = Number(opcao)

        if (opcao === 1){
            cadastroAlunos(alunos,menuPrincipal)
            return menuPrincipal(alunos)
        }
    
        if (opcao === 2){
            let quantidade = 0
            //PECORRE OS ALUNOS
             for (let i = 0; i < alunos.length; i++) {

                //verificação de cada aluno ativo
                if (alunos[i].ativo === true) {
                    //AUMENTA A QUANTIDADE
                    quantidade++;

                    console.log(alunos[i]);
                    console.log("\n");

                }

            }

            return menuPrincipal(alunos)

        }

        if (opcao === 3){
        cancelarMatricular(alunos,menuPrincipal)
        return menuPrincipal(alunos)
        }
    

        if (opcao === 4){
            rl.question("Digite o CPF para registrar a entrada",(cpf) => {
                let entrada = alunos.find( alunos => alunos.cpf === cpf) 
                
                if(!entrada){
                    console.log("CPF não cadastrado ou digitado errado")
                    return menuPrincipal(alunos)
                }else{
                    entrada.entradasNoMes++
                    console.log("Entrada registrada com sucesso");
                    return menuPrincipal(alunos);
                }
            } )
        }

        if(opcao !== 1 && opcao !== 2 && opcao !== 3 && opcao !== 4){}
            console.log("Opção invalida.... Porfavor tente novamente!!!!")
            menuPrincipal(alunos)
    })

}

export default menuPrincipal