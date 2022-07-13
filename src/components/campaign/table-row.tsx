import { Campaign } from "../../protocols/protocols";

type IHandle = {
    (props: any): any
}

const TableRow: React.FC<{ campaign: Campaign, handle: IHandle, deleted: IHandle }> = ({ campaign, handle, deleted }) => {
    const saveIdInLocalstorageLaunch = () => {
        handle({})
        localStorage.setItem('campaignId', campaign._id)
    }

    const saveIdInLocalstorageDelete = () => {
        deleted({})
        localStorage.setItem('campaignId', campaign._id)
    }
    return (
        <tr>
            <td className="title">{campaign.name}</td>
            <td className="datas">
                <ul>
                    <li>total de oportunidades: <br /><span>{campaign.totalOfOpportunities}</span></li>
                    <li>não houve contato: <br /><span>{campaign.thereWasNoContact}</span></li>
                    <li>contatos realizados: <br /><span>{campaign.contactMade}</span></li>
                    <li>não tem interesse: <br /><span>{campaign.notInterested}</span></li>
                    <li>contato tem interesse: <br /><span>{campaign.hasInterest}</span></li>
                    <li>sem retorno de contato: <br /><span>{campaign.noContactReturn}</span></li>
                </ul>
            </td>
            <td className="actions">
                <ul>
                    <li>
                        <a href="link para extrair relatório">
                            <span>extrair relatório</span><br/>
                            <i className="uil uil-file-search-alt"></i>
                        </a>
                    </li>
                    <li>
                        <a href={`/campaign/${campaign._id}`}>
                            <span>visualizar dados</span><br/>
                            <i className="uil uil-eye"></i>
                        </a>
                    </li>
                    <li>
                        <a onClick={ saveIdInLocalstorageLaunch }>
                            <span>disparar campanha</span><br/>
                            <i className="uil uil-plane-departure"></i>
                        </a>
                    </li>
                    <li>
                        <a onClick={ saveIdInLocalstorageDelete }>
                            <span>deletar campanha</span><br/>
                            <i className="uil uil-trash-alt"></i>
                        </a>
                    </li>
                </ul>
            </td>
        </tr>
    )
}

export default TableRow;