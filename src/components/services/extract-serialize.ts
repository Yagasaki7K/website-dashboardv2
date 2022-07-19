import { Campaign, Opportunity } from "../../protocols/protocols";

const statusSerialize = (status: Opportunity['status_message']) => {
    switch (status) {
        case 'read':
            return 'Mensagem foi lida'
        case 'delivered':
            return 'Mensagem foi entregue'
        case 'notLaunch':
            return 'Mensagem não disparada' 
        default:
            return 'O usuário não tem um telefone'
    }
}

export const columnsFormat = [
    {
        wch: 32
    },
    {
        wch: 18
    },
    {
        wch: 32
    },
    {
        wch: 18
    },
    {
        wch: 32
    },
    {
        wch: 32
    },
    {
        wch: 32
    },
]

export const extractSerialize = (campaign: Campaign) => {
    const mapper = campaign.opportunities.map((element) => {
        return ({
            Nome: element.name,
            Telefone: element.phone,
            // ['Status da mensagem']: statusSerialize(element.status_message),
            ['Status da mensagem']: element.status_message,
            ['Usuário tem interesse em agendar um horário']: element.hasInterest,
            ['Usuário precisou de ajuda de um atendente para agendar um horário']: element.needHelp,
            ['Resposta de quem não tem interesse']: element.search,
            ['Dia/Hora da ultima atualização do status da mensagem']: element.timestamp,
        })
    })

    return mapper
}
