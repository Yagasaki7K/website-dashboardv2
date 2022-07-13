import { Opportunity } from "../../protocols/protocols";
import TableRow from "./table-row";

const TableOpportunities: React.FC<{ opportunities: Opportunity[] }> = ({ opportunities }) => {
  const makeTableRow = () => {
    return (
      <tbody>
        {opportunities.map((element) => <TableRow opportunity={element} key={ element._id } />)}
      </tbody>
    )
  }

  return makeTableRow();
}

export default TableOpportunities;