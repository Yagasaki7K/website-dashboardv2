import { Campaign } from "../../protocols/protocols"

const MetricElements: React.FC<{ campaign: Campaign }> = ({ campaign }) => {
    return (
        <div className="datas">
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
        </div>
    )
}

export default MetricElements;