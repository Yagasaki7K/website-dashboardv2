import { Opportunity } from "../../protocols/protocols";

const TableRow: React.FC<{ opportunity: Opportunity }> = ({ opportunity }) => {
    return (
        <tr>
            <td>{opportunity.name}</td>
            <td className="datas">
                <span>{ opportunity.phone }</span>
            </td>
            <td>
                <span>{ opportunity.search }</span>
            </td>
        </tr>
    )
}

export default TableRow;