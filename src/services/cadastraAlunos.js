import rl from "./rl.js";
import {promptAluno,adicionarAluno} from "./alunosPrompt.js";

let proximoID = 1


function cadastroAlunos(alunos,menuPrincipal){
    rl.question("Nome: ", (nome) => {
        
        if (nome == ""){
            console.log("Nome invalido! Tente novamente")
            return menuPrincipal(alunos)
        }

        rl.question("CPF: ", (cpf) => {
        
        if (cpf == ""){
            console.log("CPF invalido! Tente novamente")
            return menuPrincipal(alunos)
        }
        
            //VALIDAÇÃO DO CPF
            let AlunoEncotrado = alunos.find(
            alunos => alunos.cpf === cpf)

            //SE ENCONTRA O ALUNO VOLTA PARA O MENU PRINCIPAL
            if(AlunoEncotrado){
                console.log("Aluno Encontrado em nosso sistema!")
                    return menuPrincipal(alunos)
                }
            
            //SE NÃO ENCONTRA VAI CONTINUAR
            rl.question("Idade: ", (idade) => {
                            
            if (idade == ""){
                console.log("Idade invalido! Tente novamente")
                return menuPrincipal(alunos)
            }
        
                rl.question("Plano: ", (plano) => {
                            
                if (plano == ""){
                    console.log("Plano invalido! Tente novamente")
                    return menuPrincipal(alunos)
                }
        
                    rl.question("Data do Vencimento: ", (vencimento) => {
                        
                        const adicionar = promptAluno(
                        proximoID++,
                        nome,
                        cpf,
                        idade,
                        plano,
                        vencimento,
                        );

                        //ADICIONANDO A CONTA NO CONTAS CRIADAS
                        adicionarAluno(alunos,adicionar);

                        //RETORNANDO PARA O MENU PRINCIPAL COM A CONTA CRIADA
                        return menuPrincipal(alunos)
                    })
                })
            })
        })
    })    
}



export default cadastroAlunos

