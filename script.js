    // FUNCTION DE CALCULAR QUAL QUEST É BASEADA EM TEMPO
    
    function calcularQuest(tempoEmMinutos){

    const blocosTempo = Math.floor(tempoEmMinutos / 30);
    let xp;
    let tipoDeQuest;

    if (tempoEmMinutos <= 120) { 
        tipoDeQuest = "Anomalia";
        if (blocosTempo === 0 ){    
            xp = 30;
            }  else {
                xp = blocosTempo * 30;}
            }

    //Titã
    else if (tempoEmMinutos >= 480) {
        tipoDeQuest = "Titã";
        const blocosExtras = blocosTempo - 16;
        xp = 1440 + (blocosExtras * 240);}

    // Guardião
    else {
        tipoDeQuest = "Guardião";
        const blocosExtras = blocosTempo - 4;
        xp = 240 + (blocosExtras * 80);}

    return {tipo: tipoDeQuest, xp: xp};

    }

    // FUNCTION DE CONVERSÃO DE TEMPO

    function converterTempo (horas, minutos) {
        const tempoTotal = horas * 60 + minutos;
        return tempoTotal;

    }

const quest = {
        idQuest: 1, // INT
        nome: "Nome do Cliente", // VARCHAR:(30)
        tempoEsforco: 20, // INT
        dataEntrega: "00/00/0000 - 18h30", // Date Time
        coluna: "Mural de Missões", // CHAR
        tipo: null, // CHAR
        xp: null, // INT
        prioridadeQuest: "Alta", // VARCHAR(30)
        dataConclusao: null,
        descricaoQuest: "O que deve ser feito na Quest e links úteis.",// VARCHAR(500)
        comentariosQuest: "Se a quest tiver algum comentário a ser feito durante o processo"
    };

const resultado = calcularQuest(quest.tempoEsforco) 
quest.tipo = resultado.tipo;
quest.xp = resultado.xp;

console.log(quest);